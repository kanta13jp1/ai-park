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
  const dataPath = path.join(rootDir, "src", "data", "codex-info.ts");
  return import(pathToFileURL(dataPath).href);
}

function collectUrls(mod) {
  return [
    mod.codexOverview.docUrl,
    ...mod.officialDocLinks.map((l) => l.href),
    ...mod.codexSurfaces.map((s) => s.docUrl),
    ...mod.codexFeatures.map((f) => f.docUrl),
    ...mod.codexModels.map((m) => m.docUrl),
  ];
}

test("codex-info data arrays satisfy minimum counts, unique IDs, and schema constraints", async () => {
  const mod = await loadData();

  assert.ok(Array.isArray(mod.codexSurfaces) && mod.codexSurfaces.length === 5);
  assert.ok(Array.isArray(mod.codexModels) && mod.codexModels.length === 6);
  assert.ok(Array.isArray(mod.codexFeatures) && mod.codexFeatures.length >= 12);
  assert.ok(Array.isArray(mod.usageComparison) && mod.usageComparison.length >= 5);
  assert.ok(Array.isArray(mod.practicalExamples) && mod.practicalExamples.length >= 6);
  assert.ok(Array.isArray(mod.codexCommands) && mod.codexCommands.length >= 20);
  assert.ok(Array.isArray(mod.codexConfigTemplates) && mod.codexConfigTemplates.length >= 3);
  assert.ok(Array.isArray(mod.codexPlans) && mod.codexPlans.length >= 6);
  assert.ok(Array.isArray(mod.codexFaqs) && mod.codexFaqs.length >= 8);
  assert.ok(Array.isArray(mod.officialDocLinks) && mod.officialDocLinks.length >= 12);

  assertUniqueNonEmptyIds(mod.codexSurfaces, "id", "codexSurfaces");
  assertUniqueNonEmptyIds(mod.codexModels, "id", "codexModels");
  assertUniqueNonEmptyIds(mod.codexModels, "modelId", "codexModels");
  assertUniqueNonEmptyIds(mod.codexFeatures, "id", "codexFeatures");
  assertUniqueNonEmptyIds(mod.usageComparison, "surface", "usageComparison");
  assertUniqueNonEmptyIds(mod.practicalExamples, "id", "practicalExamples");
  assertUniqueNonEmptyIds(mod.codexConfigTemplates, "id", "codexConfigTemplates");
  assertUniqueNonEmptyIds(mod.codexPlans, "id", "codexPlans");
  assertUniqueNonEmptyIds(mod.codexFaqs, "id", "codexFaqs");
  assertUniqueNonEmptyIds(mod.officialDocLinks, "href", "officialDocLinks");

  // モデル表は公式 Models ページの推奨モデル 6 件と一致すること
  const expectedModelIds = [
    "gpt-6.2-astra",
    "gpt-6.2-sol",
    "gpt-6-astra",
    "gpt-6.1-sol",
    "gpt-6.1-terra",
    "gpt-6-luna",
  ];
  assert.deepEqual(
    mod.codexModels.map((m) => m.modelId),
    expectedModelIds,
    "codexModels must list the recommended models from the official Models page"
  );
  for (const m of mod.codexModels) {
    assert.ok(m.name.trim().length > 0, `${m.modelId}: name`);
    assert.ok(m.positioning.trim().length > 0, `${m.modelId}: positioning`);
    assert.ok(m.docUrl.trim().length > 0, `${m.modelId}: docUrl`);
  }

  const validFeatureCategories = new Set([
    "実行環境",
    "カスタマイズ・指示",
    "連携・拡張",
    "セキュリティ・権限",
    "自動化・運用",
  ]);
  for (const f of mod.codexFeatures) {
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

  for (const plan of mod.codexPlans) {
    assert.ok(plan.name.trim().length > 0 && plan.price.trim().length > 0, `Plan ${plan.id}: name/price`);
    assert.ok(Array.isArray(plan.highlights) && plan.highlights.length >= 2, `Plan ${plan.id} needs >= 2 highlights`);
  }
});

test("codex-info external URLs use the official learn.chatgpt.com host, are unique, and avoid redirecting legacy URLs", async () => {
  const mod = await loadData();
  const raw = fs.readFileSync(path.join(rootDir, "src", "data", "codex-info.ts"), "utf8");

  const allowedHosts = new Set(["learn.chatgpt.com"]);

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

  // 旧ドメイン developers.openai.com/codex は learn.chatgpt.com へリダイレクトされるため使用禁止
  assert.equal(raw.includes("developers.openai.com"), false, "Redirecting host developers.openai.com must not be used");

  assert.equal(/@ml-mightylink\.com/i.test(raw), false, "Employee email domain must not appear");
  assert.equal(/\b0\d{1,3}-\d{2,4}-\d{4}\b/.test(raw), false, "Raw phone number must not appear");
});

test(
  "codex-info external URLs return HTTP 200 at their final URL with a non-empty title (live GET)",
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

test("codex-info page enforces WAI-ARIA APG and button hygiene", () => {
  const pageSrc = fs.readFileSync(path.join(rootDir, "src", "app", "codex-info", "page.tsx"), "utf8");

  assertAllButtonsHaveTypeButton(pageSrc, "src/app/codex-info/page.tsx");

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
    "HeroBanner",
    'scope="col"',
    "tabIndex={selected ? 0 : -1}",
    '<caption className="sr-only">',
    "cx-",
    'href="/claude-code-info"',
    'href="/muse-info"',
  ]) {
    assert.ok(pageSrc.includes(token), `codex-info/page.tsx missing required token: ${token}`);
  }
});

test("codex-info is registered in route-metadata SSOT, layout, feature-status, and navigation (claude-code-info / muse-info coexist)", () => {
  const layoutSrc = fs.readFileSync(path.join(rootDir, "src", "app", "codex-info", "layout.tsx"), "utf8");
  assert.match(layoutSrc, /export const metadata:\s*Metadata\s*=\s*getRouteMetadata\("\/codex-info"\)/);

  const metaSrc = fs.readFileSync(path.join(rootDir, "src", "data", "route-metadata.ts"), "utf8");
  assert.ok(metaSrc.includes('"/codex-info"'), "route-metadata.ts missing /codex-info");
  // 既存ハブの登録が残っていること（共存確認）
  assert.ok(metaSrc.includes('"/claude-code-info"'), "route-metadata.ts must keep /claude-code-info");
  assert.ok(metaSrc.includes('"/muse-info"'), "route-metadata.ts must keep /muse-info");

  // 未検証機能として正直に登録されていること（isVerified: false を単一レコード内に限定して検査）
  const featureSrc = fs.readFileSync(path.join(rootDir, "src", "data", "feature-status.ts"), "utf8");
  assert.match(
    featureSrc,
    /id:\s*"codex-info"[^}]*?isVerified:\s*false/,
    "feature-status.ts must register codex-info with isVerified: false"
  );
  assert.match(
    featureSrc,
    /id:\s*"codex-info"[^}]*?currentBadge:\s*"🚧 工事中"/,
    "feature-status.ts must register codex-info with the under-construction badge"
  );
  assert.match(featureSrc, /id:\s*"claude-code-info"[^}]*?isVerified:\s*false/, "feature-status.ts must keep claude-code-info");
  assert.match(featureSrc, /id:\s*"muse-info"[^}]*?isVerified:\s*false/, "feature-status.ts must keep muse-info");

  const navSrc = fs.readFileSync(path.join(rootDir, "src", "data", "navigation.ts"), "utf8");
  assert.match(
    navSrc,
    /href:\s*"\/codex-info"[^}]*?badge:\s*"🚧 工事中"/,
    "navigation.ts must link /codex-info with the under-construction badge"
  );
  assert.ok(navSrc.includes('href: "/claude-code-info"'), "navigation.ts must keep /claude-code-info");
  assert.ok(navSrc.includes('href: "/muse-info"'), "navigation.ts must keep /muse-info");

  const paletteSrc = fs.readFileSync(path.join(rootDir, "src", "components", "CommandPalette.tsx"), "utf8");
  assert.ok(paletteSrc.includes('href: "/codex-info"'), "CommandPalette.tsx missing /codex-info");
  assert.ok(paletteSrc.includes('href: "/claude-code-info"'), "CommandPalette.tsx must keep /claude-code-info");
  assert.ok(paletteSrc.includes('href: "/muse-info"'), "CommandPalette.tsx must keep /muse-info");

  const purposeSrc = fs.readFileSync(path.join(rootDir, "src", "components", "PurposeJump.tsx"), "utf8");
  assert.ok(purposeSrc.includes('href: "/codex-info"'), "PurposeJump.tsx missing /codex-info");
  assert.ok(purposeSrc.includes('href: "/claude-code-info"'), "PurposeJump.tsx must keep /claude-code-info");
  assert.ok(purposeSrc.includes('href: "/muse-info"'), "PurposeJump.tsx must keep /muse-info");

  const omniSrc = fs.readFileSync(path.join(rootDir, "src", "components", "SiteOmnisearch.tsx"), "utf8");
  assert.ok(omniSrc.includes('href: "/codex-info"'), "SiteOmnisearch.tsx missing /codex-info");
  assert.ok(omniSrc.includes('href: "/claude-code-info"'), "SiteOmnisearch.tsx must keep /claude-code-info");
  assert.ok(omniSrc.includes('href: "/muse-info"'), "SiteOmnisearch.tsx must keep /muse-info");

  const howToSrc = fs.readFileSync(path.join(rootDir, "src", "app", "how-to", "page.tsx"), "utf8");
  assert.ok(howToSrc.includes('href: "/codex-info"'), "how-to/page.tsx resource card missing /codex-info");
  assert.ok(howToSrc.includes('href="/codex-info"'), "how-to/page.tsx quick link missing /codex-info");
  assert.ok(howToSrc.includes('href: "/claude-code-info"'), "how-to/page.tsx must keep /claude-code-info");
  assert.ok(howToSrc.includes('href: "/muse-info"'), "how-to/page.tsx must keep /muse-info");
});
