import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";

const rootDir = process.cwd();

function assertAllButtonsHaveTypeButton(source, fileLabel) {
  const buttonMatches = [...source.matchAll(/<button\b/g)];
  assert.ok(buttonMatches.length > 0, `${fileLabel} should contain buttons`);
  for (let i = 0; i < buttonMatches.length; i++) {
    const start = buttonMatches[i].index;
    const nextStart = i + 1 < buttonMatches.length ? buttonMatches[i + 1].index : source.length;
    const chunk = source.slice(start, Math.min(nextStart, start + 350));
    assert.match(
      chunk,
      /\btype="button"/,
      `${fileLabel}: button at index ${start} is missing type="button"`
    );
  }
}

function assertUniqueNonEmptyIds(items, key, label) {
  const seen = new Set();
  for (const item of items) {
    const val = item[key];
    assert.ok(typeof val === "string" && val.trim().length > 0, `${label}: empty ${key}`);
    assert.ok(!seen.has(val), `${label}: duplicate ${key} "${val}"`);
    seen.add(val);
  }
}

async function loadData() {
  const dataPath = path.join(rootDir, "src", "data", "claude-code-info.ts");
  return import(pathToFileURL(dataPath).href);
}

function collectUrls(mod) {
  return [
    ...mod.officialDocLinks.map((l) => l.href),
    ...mod.claudeCodeSurfaces.map((s) => s.docUrl),
    ...mod.claudeCodeFeatures.map((f) => f.docUrl),
    ...mod.claudeModels.map((m) => m.docUrl),
    ...mod.claudePlans.map((p) => p.docUrl),
  ];
}

test("claude-code-info data arrays satisfy minimum counts, unique IDs, and schema constraints", async () => {
  const mod = await loadData();

  assert.ok(Array.isArray(mod.claudeCodeSurfaces) && mod.claudeCodeSurfaces.length === 5);
  assert.ok(Array.isArray(mod.claudeModels) && mod.claudeModels.length === 4);
  assert.ok(Array.isArray(mod.claudePlans) && mod.claudePlans.length >= 6);
  assert.ok(Array.isArray(mod.claudeCodeFeatures) && mod.claudeCodeFeatures.length >= 16);
  assert.ok(Array.isArray(mod.usageComparison) && mod.usageComparison.length >= 6);
  assert.ok(Array.isArray(mod.practicalExamples) && mod.practicalExamples.length >= 6);
  assert.ok(Array.isArray(mod.claudeCommands) && mod.claudeCommands.length >= 30);
  assert.ok(Array.isArray(mod.claudeConfigTemplates) && mod.claudeConfigTemplates.length >= 4);
  assert.ok(Array.isArray(mod.claudeFaqs) && mod.claudeFaqs.length >= 10);
  assert.ok(Array.isArray(mod.officialDocLinks) && mod.officialDocLinks.length >= 12);

  assertUniqueNonEmptyIds(mod.claudeCodeSurfaces, "id", "claudeCodeSurfaces");
  assertUniqueNonEmptyIds(mod.claudeModels, "id", "claudeModels");
  assertUniqueNonEmptyIds(mod.claudeModels, "apiId", "claudeModels");
  assertUniqueNonEmptyIds(mod.claudePlans, "id", "claudePlans");
  assertUniqueNonEmptyIds(mod.claudeCodeFeatures, "id", "claudeCodeFeatures");
  assertUniqueNonEmptyIds(mod.usageComparison, "surface", "usageComparison");
  assertUniqueNonEmptyIds(mod.practicalExamples, "id", "practicalExamples");
  assertUniqueNonEmptyIds(mod.claudeConfigTemplates, "id", "claudeConfigTemplates");
  assertUniqueNonEmptyIds(mod.claudeFaqs, "id", "claudeFaqs");
  assertUniqueNonEmptyIds(mod.officialDocLinks, "href", "officialDocLinks");

  // モデル表は公式モデル概要ページの最新 4 モデルと一致すること
  const expectedApiIds = ["claude-fable-5-2", "claude-opus-5-5", "claude-sonnet-5-5", "claude-haiku-5-5"];
  assert.deepEqual(
    mod.claudeModels.map((m) => m.apiId),
    expectedApiIds,
    "claudeModels must list the 4 latest models from the official models overview"
  );
  for (const m of mod.claudeModels) {
    assert.equal(m.contextWindow, "1M tokens", `${m.apiId}: contextWindow`);
    assert.equal(m.maxOutput, "128K tokens", `${m.apiId}: maxOutput`);
    assert.ok(m.priceInput.trim().length > 0 && m.priceOutput.trim().length > 0, `${m.apiId}: prices`);
    assert.ok(m.positioning.trim().length > 0, `${m.apiId}: positioning`);
  }

  for (const plan of mod.claudePlans) {
    assert.ok(plan.name.trim().length > 0 && plan.price.trim().length > 0, `Plan ${plan.id}: name/price`);
    assert.ok(Array.isArray(plan.highlights) && plan.highlights.length >= 3, `Plan ${plan.id} needs >= 3 highlights`);
  }

  const validFeatureCategories = new Set(["導入・基本操作", "カスタマイズ・拡張", "連携・自動化", "セキュリティ・権限"]);
  for (const f of mod.claudeCodeFeatures) {
    assert.ok(validFeatureCategories.has(f.category), `Invalid feature category in ${f.id}`);
    assert.ok(f.summary && f.practicalTip && f.docUrl, `Missing fields in feature ${f.id}`);
    assert.ok(Array.isArray(f.details) && f.details.length >= 3, `Feature ${f.id} needs >= 3 details`);
  }

  const validExampleCategories = new Set(["調査・設計", "実装・リファクタ", "テスト・レビュー", "自動化・標準化"]);
  for (const ex of mod.practicalExamples) {
    assert.ok(validExampleCategories.has(ex.category), `Invalid example category in ${ex.id}`);
    assert.ok(ex.prompt && ex.scene, `Missing fields in example ${ex.id}`);
    assert.ok(ex.workflowSteps.length >= 3 && ex.checkPoints.length >= 2, `Example ${ex.id} needs steps/checkpoints`);
  }
});

test("claude-code-info external URLs use official Anthropic hosts, are unique, and avoid redirecting legacy URLs", async () => {
  const mod = await loadData();
  const raw = fs.readFileSync(path.join(rootDir, "src", "data", "claude-code-info.ts"), "utf8");

  const allowedHosts = new Set([
    "claude.com",
    "platform.claude.com",
    "code.claude.com",
    "support.claude.com",
  ]);

  const urls = collectUrls(mod);
  for (const url of urls) {
    assert.ok(typeof url === "string" && !/\s/.test(url), `URL contains whitespace: "${url}"`);
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:", `Non-HTTPS URL: ${url}`);
    assert.ok(allowedHosts.has(parsed.hostname), `Unexpected doc host in ${url}`);
  }

  // 公式リンク集の中での重複は禁止（同一 URL の docUrl 再利用自体は正当。
  // 別表記が同一最終 URL へ収束する「重複リダイレクト」はライブ GET テストで res.url === url を検証して排除する）
  assertUniqueNonEmptyIds(mod.officialDocLinks, "href", "officialDocLinks");

  // 旧ドメイン docs.claude.com は新ドメインへリダイレクトされるため使用禁止
  assert.equal(raw.includes("docs.claude.com"), false, "Legacy redirecting host docs.claude.com must not be used");
  assert.equal(raw.includes("anthropic.com/api"), false, "Redirecting URL anthropic.com/api must not be used");
  // 本ハブは Claude Code に限定し、一般向け製品ページには依存しない
  assert.equal(raw.includes("https://claude.com/product/"), false, "General product pages must not be used in the Claude Code hub");

  assert.equal(/@ml-mightylink\.com/i.test(raw), false, "Employee email domain must not appear");
  assert.equal(/\b0\d{1,3}-\d{2,4}-\d{4}\b/.test(raw), false, "Raw phone number must not appear");
});

test(
  "claude-code-info external URLs return HTTP 200 at their final URL with a non-empty title (live GET)",
  { timeout: 180000, skip: process.env.LIVE_URL_CHECK !== "1" && "外部サイトの実測は LIVE_URL_CHECK=1 のときだけ実行（check-external-links.yml）" },
  async () => {
    const mod = await loadData();
    const urls = [...new Set(collectUrls(mod))];
    assert.ok(urls.length >= 20, `Expected at least 20 unique external URLs, got ${urls.length}`);

    const failures = [];
    for (const url of urls) {
      try {
        const res = await fetch(url, {
          redirect: "follow",
          headers: {
            "user-agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
            accept: "text/html,application/xhtml+xml",
          },
        });
        const html = await res.text();
        const title = (html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1] ?? "").trim();
        if (res.status !== 200) failures.push(`${url}: HTTP ${res.status}`);
        else if (res.url !== url) failures.push(`${url}: redirected to ${res.url}`);
        else if (!title) failures.push(`${url}: empty <title>`);
      } catch (err) {
        failures.push(`${url}: fetch error ${err.message}`);
      }
    }
    assert.deepEqual(failures, [], `Live URL verification failures:\n${failures.join("\n")}`);
  }
);

test("claude-code-info page enforces WAI-ARIA APG, safe inline code, and button hygiene", () => {
  const pageSrc = fs.readFileSync(path.join(rootDir, "src", "app", "claude-code-info", "page.tsx"), "utf8");

  assertAllButtonsHaveTypeButton(pageSrc, "src/app/claude-code-info/page.tsx");

  for (const token of [
    'role="tablist"',
    'role="tab"',
    "aria-selected",
    "aria-controls",
    'role="tabpanel"',
    "aria-labelledby",
    "aria-pressed",
    "aria-expanded",
    'aria-live="polite"',
    "ArrowRight",
    "ArrowLeft",
    "Home",
    "End",
    "min-w-[640px]",
    "whitespace-nowrap",
    "UnderConstructionAlert",
    "copyTimeoutRef",
    'scope="col"',
    "tabIndex={0}",
    "<InlineCodeText",
    '<caption className="sr-only">',
    "cc-tablist-container",
    "工事中",
    'href="/muse-info"',
    'href="/codex-info"',
  ]) {
    assert.ok(pageSrc.includes(token), `claude-code-info/page.tsx missing required token: ${token}`);
  }
});

test("claude-code-info is registered in route-metadata SSOT, layout, feature-status, and navigation; legacy /claude-info is gone", () => {
  const layoutSrc = fs.readFileSync(path.join(rootDir, "src", "app", "claude-code-info", "layout.tsx"), "utf8");
  assert.match(layoutSrc, /export const metadata:\s*Metadata\s*=\s*getRouteMetadata\("\/claude-code-info"\)/);

  const metaSrc = fs.readFileSync(path.join(rootDir, "src", "data", "route-metadata.ts"), "utf8");
  assert.ok(metaSrc.includes('"/claude-code-info"'), "route-metadata.ts missing /claude-code-info");
  assert.equal(metaSrc.includes('"/claude-info"'), false, "route-metadata.ts must not keep the legacy /claude-info route");

  // 未検証機能として正直に登録されていること（isVerified: false を単一レコード内に限定して検査）
  const featureSrc = fs.readFileSync(path.join(rootDir, "src", "data", "feature-status.ts"), "utf8");
  assert.match(
    featureSrc,
    /id:\s*"claude-code-info"[^}]*?isVerified:\s*false/,
    "feature-status.ts must register claude-code-info with isVerified: false"
  );
  assert.match(
    featureSrc,
    /id:\s*"claude-code-info"[^}]*?currentBadge:\s*"🚧 工事中"/,
    "feature-status.ts must register claude-code-info with the under-construction badge"
  );
  assert.equal(featureSrc.includes('id: "claude-info"'), false, "feature-status.ts must not keep the legacy claude-info id");

  const navSrc = fs.readFileSync(path.join(rootDir, "src", "data", "navigation.ts"), "utf8");
  assert.match(
    navSrc,
    /href:\s*"\/claude-code-info"[^}]*?badge:\s*"🚧 工事中"/,
    "navigation.ts must link /claude-code-info with the under-construction badge"
  );
  assert.equal(navSrc.includes('href: "/claude-info"'), false, "navigation.ts must not keep the legacy /claude-info link");

  // 旧ハブのファイルが残っていないこと
  assert.equal(fs.existsSync(path.join(rootDir, "src", "app", "claude-info")), false, "legacy src/app/claude-info must be removed");
  assert.equal(fs.existsSync(path.join(rootDir, "src", "data", "claude-info.ts")), false, "legacy src/data/claude-info.ts must be removed");
});
