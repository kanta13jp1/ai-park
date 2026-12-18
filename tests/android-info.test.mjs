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
  const dataPath = path.join(rootDir, "src", "data", "android-info.ts");
  return import(pathToFileURL(dataPath).href);
}

function collectUrls(mod) {
  return [
    ...mod.officialDocLinks.map((l) => l.href),
    ...mod.androidEntryPoints.map((s) => s.docUrl),
    ...mod.androidVersions.map((r) => r.docUrl),
    ...mod.androidProgramPlans.map((p) => p.docUrl),
    ...mod.androidFeatures.map((f) => f.docUrl),
  ];
}

test("android-info data arrays satisfy minimum counts, unique IDs, and schema constraints", async () => {
  const mod = await loadData();

  assert.ok(Array.isArray(mod.androidEntryPoints) && mod.androidEntryPoints.length === 5);
  assert.ok(Array.isArray(mod.androidVersions) && mod.androidVersions.length >= 5);
  assert.ok(Array.isArray(mod.androidProgramPlans) && mod.androidProgramPlans.length >= 3);
  assert.ok(Array.isArray(mod.distributionComparison) && mod.distributionComparison.length >= 5);
  assert.ok(Array.isArray(mod.androidFeatures) && mod.androidFeatures.length >= 24);
  assert.ok(Array.isArray(mod.practicalExamples) && mod.practicalExamples.length >= 6);
  assert.ok(Array.isArray(mod.androidProcedures) && mod.androidProcedures.length >= 10);
  assert.ok(Array.isArray(mod.androidChecklists) && mod.androidChecklists.length >= 4);
  assert.ok(Array.isArray(mod.androidFaqs) && mod.androidFaqs.length >= 10);
  assert.ok(Array.isArray(mod.officialDocLinks) && mod.officialDocLinks.length >= 12);

  assertUniqueNonEmptyIds(mod.androidEntryPoints, "id", "androidEntryPoints");
  assertUniqueNonEmptyIds(mod.androidVersions, "id", "androidVersions");
  assertUniqueNonEmptyIds(mod.androidProgramPlans, "id", "androidProgramPlans");
  assertUniqueNonEmptyIds(mod.distributionComparison, "surface", "distributionComparison");
  assertUniqueNonEmptyIds(mod.androidFeatures, "id", "androidFeatures");
  assertUniqueNonEmptyIds(mod.practicalExamples, "id", "practicalExamples");
  assertUniqueNonEmptyIds(mod.androidChecklists, "id", "androidChecklists");
  assertUniqueNonEmptyIds(mod.androidFaqs, "id", "androidFaqs");
  assertUniqueNonEmptyIds(mod.officialDocLinks, "href", "officialDocLinks");

  // バージョンと API レベルの対応はターゲット API 要件ページ（2026-12-03 確認）の表記と一致すること
  const apiByName = Object.fromEntries(mod.androidVersions.map((v) => [v.name, v.apiLevel]));
  assert.equal(apiByName["Android 16"], "API 36", "Android 16 must be API 36");
  assert.equal(apiByName["Android 15"], "API 35", "Android 15 must be API 35");
  assert.equal(apiByName["Android 14"], "API 34", "Android 14 must be API 34");
  assert.equal(apiByName["Android 13"], "API 33", "Android 13 must be API 33");
  // Android 17 はベータ提供中で、確認した公式ページに API レベルの明記がないため数値を載せない
  assert.equal(apiByName["Android 17"], "—", "Android 17 API level must stay unstated");

  // 開発者登録料とサービス手数料は Play Console ヘルプの表記と一致すること
  const planPrice = Object.fromEntries(mod.androidProgramPlans.map((p) => [p.id, p.price]));
  assert.ok(planPrice["developer-account"].includes("$25"), "Developer account fee must be $25");
  assert.ok(planPrice["service-fee"].includes("15%"), "Service fee must include 15%");
  assert.ok(planPrice["service-fee"].includes("30%"), "Service fee must include 30%");
  assert.ok(planPrice["subscriptions"].includes("15%"), "Subscription fee must be 15%");

  for (const plan of mod.androidProgramPlans) {
    assert.ok(plan.name.trim().length > 0 && plan.price.trim().length > 0, `Plan ${plan.id}: name/price`);
    assert.ok(Array.isArray(plan.highlights) && plan.highlights.length >= 2, `Plan ${plan.id} needs >= 2 highlights`);
  }

  const validFeatureCategories = new Set([
    "導入・開発環境",
    "フレームワーク・機能連携",
    "配布・審査・運用",
    "設計・プライバシー・セキュリティ",
  ]);
  for (const f of mod.androidFeatures) {
    assert.ok(validFeatureCategories.has(f.category), `Invalid feature category in ${f.id}`);
    assert.ok(f.summary && f.practicalTip && f.docUrl, `Missing fields in feature ${f.id}`);
    assert.ok(Array.isArray(f.details) && f.details.length >= 3, `Feature ${f.id} needs >= 3 details`);
  }

  const validExampleCategories = new Set(["申請・公開", "テスト・配布", "運用・更新", "審査・プライバシー"]);
  for (const ex of mod.practicalExamples) {
    assert.ok(validExampleCategories.has(ex.category), `Invalid example category in ${ex.id}`);
    assert.ok(ex.prompt && ex.scene, `Missing fields in example ${ex.id}`);
    assert.ok(ex.workflowSteps.length >= 3 && ex.checkPoints.length >= 2, `Example ${ex.id} needs steps/checkpoints`);
  }

  const validFaqCategories = new Set(["基本・登録", "開発・配布", "審査・プライバシー"]);
  for (const faq of mod.androidFaqs) {
    assert.ok(validFaqCategories.has(faq.category), `Invalid FAQ category in ${faq.id}`);
    assert.ok(faq.question.trim().length > 0 && faq.answer.trim().length > 0, `FAQ ${faq.id} needs question/answer`);
  }
});

test("android-info external URLs use official Google / Kotlin hosts, pin ?hl=en on devsite hosts, and avoid redirecting legacy URLs", async () => {
  const mod = await loadData();
  const raw = fs.readFileSync(path.join(rootDir, "src", "data", "android-info.ts"), "utf8");

  const allowedHosts = new Set([
    "developer.android.com",
    "source.android.com",
    "support.google.com",
    "kotlinlang.org",
    "www.android.com",
  ]);
  const pinnedHosts = new Set(["developer.android.com", "source.android.com"]);

  const urls = collectUrls(mod);
  for (const url of urls) {
    assert.ok(typeof url === "string" && !/\s/.test(url), `URL contains whitespace: "${url}"`);
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:", `Non-HTTPS URL: ${url}`);
    assert.ok(allowedHosts.has(parsed.hostname), `Unexpected doc host in ${url}`);
    // devsite 系ホストはロケール/サインイン付与を避けるため ?hl=en を付けた URL を正本とする
    if (pinnedHosts.has(parsed.hostname)) {
      assert.ok(url.includes("?hl=en"), `devsite URL must pin ?hl=en: ${url}`);
    }
  }

  // 公式リンク集の中での重複は禁止（同一 URL の docUrl 再利用自体は正当。
  // 別表記が同一最終 URL へ収束する「重複リダイレクト」はライブ GET テストで res.url === url を検証して排除する）
  assertUniqueNonEmptyIds(mod.officialDocLinks, "href", "officialDocLinks");

  // リダイレクトが実測された旧 URL パターンは使用禁止
  assert.equal(raw.includes("developer.android.com/jetpack/compose"), false, "Redirecting URL /jetpack/compose must not be used (use /compose)");
  assert.equal(raw.includes("developer.android.com/training/basics/firstapp"), false, "Redirecting URL /training/basics/firstapp must not be used (use the Codelab URL)");
  assert.equal(raw.includes("topic/libraries/architecture/workmanager"), false, "Redirecting URL workmanager (topic path) must not be used");
  assert.equal(raw.includes("developer.android.com/topic/performance/vitals"), false, "Redirecting URL /topic/performance/vitals must not be used (use /google/play/vitals)");
  assert.equal(raw.includes("build/releases/gradle-plugin"), false, "Moving-target URL gradle-plugin releases must not be used");
  assert.equal(raw.includes('"https://source.android.com/"'), false, "Sign-in redirecting AOSP root URL must not be used (use /docs)");
  assert.equal(raw.includes("https://play.google.com"), false, "play.google.com is outside the verified host set and must not be linked");

  assert.equal(/@ml-mightylink\.com/i.test(raw), false, "Employee email domain must not appear");
  assert.equal(/\b0\d{1,3}-\d{2,4}-\d{4}\b/.test(raw), false, "Raw phone number must not appear");
});

test(
  "android-info external URLs return HTTP 200 at their final URL with a non-empty title (live GET)",
  { timeout: 420000, skip: process.env.LIVE_URL_CHECK !== "1" && "外部サイトの実測は LIVE_URL_CHECK=1 のときだけ実行（check-external-links.yml）" },
  async () => {
    const mod = await loadData();
    const urls = [...new Set(collectUrls(mod))];
    assert.ok(urls.length >= 40, `Expected at least 40 unique external URLs, got ${urls.length}`);

    // devsite はブラウザ UA に auto_signin を付与し、素の URL にはロケール hl を付けるため、
    // ハブ側で ?hl=en を固定した URL を、デフォルト fetch（UA 上書きなし）で実測する
    const failures = [];
    const warnings = [];
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    for (const url of urls) {
      // Transient 429/5xx (rate limit / overloaded host) are retried up to 3
      // attempts with backoff (5s, 10s), then tolerated as a warning:
      // the host answered, so this is not link rot. 404/other statuses,
      // redirects, empty <title> and network errors still fail.
      let res = null;
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          res = await fetch(url, { redirect: "follow" });
          if (res.status !== 429 && res.status < 500) break;
          if (attempt < 3) await sleep(attempt === 1 ? 5000 : 10000);
        } catch (err) {
          failures.push(`${url}: fetch error ${err.message}`);
          res = null;
          break;
        }
      }
      if (res === null) continue;
      if (res.status === 429 || res.status >= 500) {
        warnings.push(`${url}: HTTP ${res.status} (tolerated after 3 attempts)`);
        continue;
      }
      try {
        const html = await res.text();
        const title = (html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1] ?? "").trim();
        if (res.status !== 200) failures.push(`${url}: HTTP ${res.status}`);
        else if (res.url !== url) failures.push(`${url}: redirected to ${res.url}`);
        else if (!title) failures.push(`${url}: empty <title>`);
      } catch (err) {
        failures.push(`${url}: fetch error ${err.message}`);
      }
    }
    if (warnings.length > 0) {
      console.warn(`Live URL warnings (tolerated transient 429/5xx):\n${warnings.join("\n")}`);
    }
    assert.deepEqual(failures, [], `Live URL verification failures:\n${failures.join("\n")}`);
  }
);

test("android-info page enforces WAI-ARIA APG, safe inline code, and button hygiene", () => {
  const pageSrc = fs.readFileSync(path.join(rootDir, "src", "app", "android-info", "page.tsx"), "utf8");

  assertAllButtonsHaveTypeButton(pageSrc, "src/app/android-info/page.tsx");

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
    "android-tablist-container",
    "工事中",
    'href="/ios-info"',
    'href="/claude-code-info"',
  ]) {
    assert.ok(pageSrc.includes(token), `android-info/page.tsx missing required token: ${token}`);
  }
});

test("android-info is registered in route-metadata SSOT, layout, feature-status, navigation, and search surfaces", () => {
  const layoutSrc = fs.readFileSync(path.join(rootDir, "src", "app", "android-info", "layout.tsx"), "utf8");
  assert.match(layoutSrc, /export const metadata:\s*Metadata\s*=\s*getRouteMetadata\("\/android-info"\)/);

  const metaSrc = fs.readFileSync(path.join(rootDir, "src", "data", "route-metadata.ts"), "utf8");
  assert.ok(metaSrc.includes('"/android-info"'), "route-metadata.ts missing /android-info");
  assert.match(metaSrc, /"\/android-info":\s*\{\s*title:\s*"Android 情報局"/, "route-metadata.ts must title /android-info as Android 情報局");
  // 既存ハブと共存すること
  assert.ok(metaSrc.includes('"/ios-info"'), "route-metadata.ts must keep /ios-info");
  assert.ok(metaSrc.includes('"/claude-code-info"'), "route-metadata.ts must keep /claude-code-info");

  // 未検証機能として正直に登録されていること（isVerified: false を単一レコード内に限定して検査）
  const featureSrc = fs.readFileSync(path.join(rootDir, "src", "data", "feature-status.ts"), "utf8");
  assert.match(
    featureSrc,
    /id:\s*"android-info"[^}]*?isVerified:\s*false/,
    "feature-status.ts must register android-info with isVerified: false"
  );
  assert.match(
    featureSrc,
    /id:\s*"android-info"[^}]*?currentBadge:\s*"🚧 工事中"/,
    "feature-status.ts must register android-info with the under-construction badge"
  );

  const navSrc = fs.readFileSync(path.join(rootDir, "src", "data", "navigation.ts"), "utf8");
  assert.match(
    navSrc,
    /href:\s*"\/android-info"[^}]*?badge:\s*"🚧 工事中"/,
    "navigation.ts must link /android-info with the under-construction badge"
  );

  // 検索・発見導線（コマンドパレット / 総合検索 / 目的別ナビ / 使い方ハブ）にも登録されていること
  const paletteSrc = fs.readFileSync(path.join(rootDir, "src", "components", "CommandPalette.tsx"), "utf8");
  assert.ok(paletteSrc.includes('href: "/android-info"'), "CommandPalette.tsx must link /android-info");

  const omniSrc = fs.readFileSync(path.join(rootDir, "src", "components", "SiteOmnisearch.tsx"), "utf8");
  assert.ok(omniSrc.includes('href: "/android-info"'), "SiteOmnisearch.tsx must link /android-info");

  const purposeSrc = fs.readFileSync(path.join(rootDir, "src", "components", "PurposeJump.tsx"), "utf8");
  assert.match(
    purposeSrc,
    /href:\s*"\/android-info"[^}]*?badge:\s*"🚧 工事中"/,
    "PurposeJump.tsx must link /android-info with the under-construction badge"
  );

  const howToSrc = fs.readFileSync(path.join(rootDir, "src", "app", "how-to", "page.tsx"), "utf8");
  assert.ok(howToSrc.includes('href: "/android-info"'), "how-to/page.tsx must link /android-info");
  assert.ok(howToSrc.includes('href="/android-info"'), "how-to/page.tsx quick links must link /android-info");
});
