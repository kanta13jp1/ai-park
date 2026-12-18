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
  const dataPath = path.join(rootDir, "src", "data", "github-info.ts");
  return import(pathToFileURL(dataPath).href);
}

function collectUrls(mod) {
  return [
    ...mod.officialDocLinks.map((l) => l.href),
    ...mod.githubEntryPoints.map((s) => s.docUrl),
    ...mod.githubPlans.map((r) => r.docUrl),
    ...mod.githubPrograms.map((p) => p.docUrl),
    ...mod.githubFeatures.map((f) => f.docUrl),
  ];
}

test("github-info data arrays satisfy minimum counts, unique IDs, and schema constraints", async () => {
  const mod = await loadData();

  assert.ok(Array.isArray(mod.githubEntryPoints) && mod.githubEntryPoints.length === 5);
  assert.ok(Array.isArray(mod.githubPlans) && mod.githubPlans.length >= 5);
  assert.ok(Array.isArray(mod.githubPrograms) && mod.githubPrograms.length >= 3);
  assert.ok(Array.isArray(mod.visibilityComparison) && mod.visibilityComparison.length >= 5);
  assert.ok(Array.isArray(mod.githubFeatures) && mod.githubFeatures.length >= 24);
  assert.ok(Array.isArray(mod.practicalExamples) && mod.practicalExamples.length >= 6);
  assert.ok(Array.isArray(mod.githubProcedures) && mod.githubProcedures.length >= 10);
  assert.ok(Array.isArray(mod.githubChecklists) && mod.githubChecklists.length >= 4);
  assert.ok(Array.isArray(mod.githubFaqs) && mod.githubFaqs.length >= 10);
  assert.ok(Array.isArray(mod.officialDocLinks) && mod.officialDocLinks.length >= 12);

  assertUniqueNonEmptyIds(mod.githubEntryPoints, "id", "githubEntryPoints");
  assertUniqueNonEmptyIds(mod.githubPlans, "id", "githubPlans");
  assertUniqueNonEmptyIds(mod.githubPrograms, "id", "githubPrograms");
  assertUniqueNonEmptyIds(mod.visibilityComparison, "surface", "visibilityComparison");
  assertUniqueNonEmptyIds(mod.githubFeatures, "id", "githubFeatures");
  assertUniqueNonEmptyIds(mod.practicalExamples, "id", "practicalExamples");
  assertUniqueNonEmptyIds(mod.githubChecklists, "id", "githubChecklists");
  assertUniqueNonEmptyIds(mod.githubFaqs, "id", "githubFaqs");
  assertUniqueNonEmptyIds(mod.officialDocLinks, "href", "officialDocLinks");

  // プラン料金は公式料金ページ（2026-12-08 確認）の表記と一致すること
  const planPrice = Object.fromEntries(mod.githubPlans.map((p) => [p.id, p.price]));
  assert.ok(planPrice["free"].includes("$0"), "Free plan must be $0");
  assert.ok(planPrice["team"].includes("$4"), "Team plan must include $4");
  assert.ok(planPrice["enterprise"].includes("$21"), "Enterprise plan must include $21");
  assert.ok(planPrice["copilot-addon"].includes("$10"), "Copilot add-on must include $10");

  for (const plan of mod.githubPrograms) {
    assert.ok(plan.name.trim().length > 0 && plan.price.trim().length > 0, `Program ${plan.id}: name/price`);
    assert.ok(Array.isArray(plan.highlights) && plan.highlights.length >= 2, `Program ${plan.id} needs >= 2 highlights`);
  }

  const validFeatureCategories = new Set([
    "導入・開発環境",
    "フレームワーク・機能連携",
    "配布・審査・運用",
    "設計・プライバシー・セキュリティ",
  ]);
  for (const f of mod.githubFeatures) {
    assert.ok(validFeatureCategories.has(f.category), `Invalid feature category in ${f.id}`);
    assert.ok(f.summary && f.practicalTip && f.docUrl, `Missing fields in feature ${f.id}`);
    assert.ok(Array.isArray(f.details) && f.details.length >= 3, `Feature ${f.id} needs >= 3 details`);
  }

  const validExampleCategories = new Set(["リポジトリ・公開", "レビュー・共同開発", "自動化・運用", "セキュリティ・管理"]);
  for (const ex of mod.practicalExamples) {
    assert.ok(validExampleCategories.has(ex.category), `Invalid example category in ${ex.id}`);
    assert.ok(ex.prompt && ex.scene, `Missing fields in example ${ex.id}`);
    assert.ok(ex.workflowSteps.length >= 3 && ex.checkPoints.length >= 2, `Example ${ex.id} needs steps/checkpoints`);
  }

  const validFaqCategories = new Set(["基本・登録", "開発・共同開発", "セキュリティ・管理"]);
  for (const faq of mod.githubFaqs) {
    assert.ok(validFaqCategories.has(faq.category), `Invalid FAQ category in ${faq.id}`);
    assert.ok(faq.question.trim().length > 0 && faq.answer.trim().length > 0, `FAQ ${faq.id} needs question/answer`);
  }
});

test("github-info external URLs use official GitHub hosts and avoid redirecting legacy URLs", async () => {
  const mod = await loadData();
  const raw = fs.readFileSync(path.join(rootDir, "src", "data", "github-info.ts"), "utf8");

  const allowedHosts = new Set([
    "docs.github.com",
    "github.com",
    "cli.github.com",
    "learn.github.com",
    "blog.github.com",
    "www.githubstatus.com",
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

  // リダイレクト・到達不可が実測された旧 URL パターンは使用禁止
  assert.equal(raw.includes("github.blog"), false, "Redirecting host github.blog must not be used (use blog.github.com)");
  assert.equal(raw.includes("education.github.com"), false, "Redirecting URL education.github.com must not be used (use github.com/education)");
  assert.equal(raw.includes("desktop.github.com"), false, "Redirecting URL desktop.github.com must not be used (use github.com/apps/desktop)");
  assert.equal(raw.includes('"https://github.com/sponsors"'), false, "Redirecting URL github.com/sponsors must not be used (use github.com/open-source/sponsors)");
  assert.equal(raw.includes("skills.github.com"), false, "Redirect-stub skills.github.com must not be used (use learn.github.com)");
  assert.equal(raw.includes("github.com/marketplace"), false, "github.com/marketplace returns HTTP 400 to a plain GET and must not be linked");
  assert.equal(raw.includes("code-security/dependabot"), false, "Redirecting legacy dependabot path must not be used (use the concepts path)");
  assert.equal(raw.includes("code-security/code-scanning"), false, "Redirecting legacy code-scanning path must not be used (use the concepts path)");
  assert.equal(raw.includes("code-security/secret-scanning"), false, "Redirecting legacy secret-scanning path must not be used (use the concepts path)");
  assert.equal(raw.includes("about-github-skills"), false, "404 URL about-github-skills must not be used");

  assert.equal(/@ml-mightylink\.com/i.test(raw), false, "Employee email domain must not appear");
  assert.equal(/\b0\d{1,3}-\d{2,4}-\d{4}\b/.test(raw), false, "Raw phone number must not appear");
});

test(
  "github-info external URLs return HTTP 200 at their final URL with a non-empty title (live GET)",
  { timeout: 300000, skip: process.env.LIVE_URL_CHECK !== "1" && "外部サイトの実測は LIVE_URL_CHECK=1 のときだけ実行（check-external-links.yml）" },
  async () => {
    const mod = await loadData();
    const urls = [...new Set(collectUrls(mod))];
    assert.ok(urls.length >= 40, `Expected at least 40 unique external URLs, got ${urls.length}`);

    const failures = [];
    for (const url of urls) {
      try {
        const res = await fetch(url, { redirect: "follow" });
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

test("github-info page enforces WAI-ARIA APG, safe inline code, and button hygiene", () => {
  const pageSrc = fs.readFileSync(path.join(rootDir, "src", "app", "github-info", "page.tsx"), "utf8");

  assertAllButtonsHaveTypeButton(pageSrc, "src/app/github-info/page.tsx");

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
    "github-tablist-container",
    "工事中",
    'href="/android-info"',
    'href="/claude-code-info"',
  ]) {
    assert.ok(pageSrc.includes(token), `github-info/page.tsx missing required token: ${token}`);
  }
});

test("github-info is registered in route-metadata SSOT, layout, feature-status, navigation, and search surfaces", () => {
  const layoutSrc = fs.readFileSync(path.join(rootDir, "src", "app", "github-info", "layout.tsx"), "utf8");
  assert.match(layoutSrc, /export const metadata:\s*Metadata\s*=\s*getRouteMetadata\("\/github-info"\)/);

  const metaSrc = fs.readFileSync(path.join(rootDir, "src", "data", "route-metadata.ts"), "utf8");
  assert.ok(metaSrc.includes('"/github-info"'), "route-metadata.ts missing /github-info");
  assert.match(metaSrc, /"\/github-info":\s*\{\s*title:\s*"GitHub 情報局"/, "route-metadata.ts must title /github-info as GitHub 情報局");
  // 既存ハブと共存すること
  assert.ok(metaSrc.includes('"/android-info"'), "route-metadata.ts must keep /android-info");
  assert.ok(metaSrc.includes('"/ios-info"'), "route-metadata.ts must keep /ios-info");

  // 未検証機能として正直に登録されていること（isVerified: false を単一レコード内に限定して検査）
  const featureSrc = fs.readFileSync(path.join(rootDir, "src", "data", "feature-status.ts"), "utf8");
  assert.match(
    featureSrc,
    /id:\s*"github-info"[^}]*?isVerified:\s*false/,
    "feature-status.ts must register github-info with isVerified: false"
  );
  assert.match(
    featureSrc,
    /id:\s*"github-info"[^}]*?currentBadge:\s*"🚧 工事中"/,
    "feature-status.ts must register github-info with the under-construction badge"
  );

  const navSrc = fs.readFileSync(path.join(rootDir, "src", "data", "navigation.ts"), "utf8");
  assert.match(
    navSrc,
    /href:\s*"\/github-info"[^}]*?badge:\s*"🚧 工事中"/,
    "navigation.ts must link /github-info with the under-construction badge"
  );

  // 検索・発見導線（コマンドパレット / 総合検索 / 目的別ナビ / 使い方ハブ）にも登録されていること
  const paletteSrc = fs.readFileSync(path.join(rootDir, "src", "components", "CommandPalette.tsx"), "utf8");
  assert.ok(paletteSrc.includes('href: "/github-info"'), "CommandPalette.tsx must link /github-info");

  const omniSrc = fs.readFileSync(path.join(rootDir, "src", "components", "SiteOmnisearch.tsx"), "utf8");
  assert.ok(omniSrc.includes('href: "/github-info"'), "SiteOmnisearch.tsx must link /github-info");

  const purposeSrc = fs.readFileSync(path.join(rootDir, "src", "components", "PurposeJump.tsx"), "utf8");
  assert.match(
    purposeSrc,
    /href:\s*"\/github-info"[^}]*?badge:\s*"🚧 工事中"/,
    "PurposeJump.tsx must link /github-info with the under-construction badge"
  );

  const howToSrc = fs.readFileSync(path.join(rootDir, "src", "app", "how-to", "page.tsx"), "utf8");
  assert.ok(howToSrc.includes('href: "/github-info"'), "how-to/page.tsx must link /github-info");
  assert.ok(howToSrc.includes('href="/github-info"'), "how-to/page.tsx quick links must link /github-info");
});
