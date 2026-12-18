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
  const dataPath = path.join(rootDir, "src", "data", "ios-info.ts");
  return import(pathToFileURL(dataPath).href);
}

function collectUrls(mod) {
  return [
    ...mod.officialDocLinks.map((l) => l.href),
    ...mod.iosEntryPoints.map((s) => s.docUrl),
    ...mod.iosReleases.map((r) => r.docUrl),
    ...mod.iosProgramPlans.map((p) => p.docUrl),
    ...mod.iosFeatures.map((f) => f.docUrl),
  ];
}

test("ios-info data arrays satisfy minimum counts, unique IDs, and schema constraints", async () => {
  const mod = await loadData();

  assert.ok(Array.isArray(mod.iosEntryPoints) && mod.iosEntryPoints.length === 5);
  assert.ok(Array.isArray(mod.iosReleases) && mod.iosReleases.length >= 4);
  assert.ok(Array.isArray(mod.iosProgramPlans) && mod.iosProgramPlans.length >= 4);
  assert.ok(Array.isArray(mod.distributionComparison) && mod.distributionComparison.length >= 5);
  assert.ok(Array.isArray(mod.iosFeatures) && mod.iosFeatures.length >= 16);
  assert.ok(Array.isArray(mod.practicalExamples) && mod.practicalExamples.length >= 6);
  assert.ok(Array.isArray(mod.iosProcedures) && mod.iosProcedures.length >= 10);
  assert.ok(Array.isArray(mod.iosChecklists) && mod.iosChecklists.length >= 4);
  assert.ok(Array.isArray(mod.iosFaqs) && mod.iosFaqs.length >= 10);
  assert.ok(Array.isArray(mod.officialDocLinks) && mod.officialDocLinks.length >= 12);

  assertUniqueNonEmptyIds(mod.iosEntryPoints, "id", "iosEntryPoints");
  assertUniqueNonEmptyIds(mod.iosReleases, "id", "iosReleases");
  assertUniqueNonEmptyIds(mod.iosProgramPlans, "id", "iosProgramPlans");
  assertUniqueNonEmptyIds(mod.distributionComparison, "surface", "distributionComparison");
  assertUniqueNonEmptyIds(mod.iosFeatures, "id", "iosFeatures");
  assertUniqueNonEmptyIds(mod.practicalExamples, "id", "practicalExamples");
  assertUniqueNonEmptyIds(mod.iosChecklists, "id", "iosChecklists");
  assertUniqueNonEmptyIds(mod.iosFaqs, "id", "iosFaqs");
  assertUniqueNonEmptyIds(mod.officialDocLinks, "href", "officialDocLinks");

  // バージョン表は Apple セキュリティリリースページ（2026-12-03 確認）の最新掲載と一致すること
  const latest = mod.iosReleases[0];
  assert.equal(latest.name, "iOS 27.2.1 / iPadOS 27.2.1", "iosReleases[0] must be the latest security release");
  assert.equal(latest.releaseDate, "2026年11月9日", "iosReleases[0] release date");
  assert.ok(latest.supportedDevices.includes("iPhone 11"), "iosReleases[0] supported devices");

  // メンバーシップ料金は公式プログラムページの表記と一致すること
  const planPrice = Object.fromEntries(mod.iosProgramPlans.map((p) => [p.id, p.price]));
  assert.equal(planPrice["developer-program"], "$99 / 年", "Developer Program price");
  assert.equal(planPrice["enterprise-program"], "$299 / 年", "Enterprise Program price");
  assert.ok(planPrice["small-business-program"].includes("15%"), "Small Business Program commission");

  for (const plan of mod.iosProgramPlans) {
    assert.ok(plan.name.trim().length > 0 && plan.price.trim().length > 0, `Plan ${plan.id}: name/price`);
    assert.ok(Array.isArray(plan.highlights) && plan.highlights.length >= 2, `Plan ${plan.id} needs >= 2 highlights`);
  }

  const validFeatureCategories = new Set([
    "導入・開発環境",
    "フレームワーク・機能連携",
    "配布・審査・運用",
    "設計・プライバシー・セキュリティ",
  ]);
  for (const f of mod.iosFeatures) {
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
  for (const faq of mod.iosFaqs) {
    assert.ok(validFaqCategories.has(faq.category), `Invalid FAQ category in ${faq.id}`);
    assert.ok(faq.question.trim().length > 0 && faq.answer.trim().length > 0, `FAQ ${faq.id} needs question/answer`);
  }
});

test("ios-info external URLs use official Apple / Swift hosts, are unique, and avoid redirecting legacy URLs", async () => {
  const mod = await loadData();
  const raw = fs.readFileSync(path.join(rootDir, "src", "data", "ios-info.ts"), "utf8");

  const allowedHosts = new Set(["developer.apple.com", "support.apple.com", "www.swift.org", "apps.apple.com"]);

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

  // リダイレクトが実測された旧 URL パターンは使用禁止
  assert.equal(raw.includes("developer.apple.com/swift-playgrounds"), false, "Redirecting URL swift-playgrounds (plural) must not be used");
  assert.equal(raw.includes("developer.apple.com/app-store/user-privacy-and-data-use"), false, "Redirecting URL app-store/user-privacy-and-data-use must not be used (use /support/user-privacy-and-data-use)");
  assert.equal(raw.includes("developer.apple.com/wwdc/"), false, "Redirecting URL /wwdc/ must not be used (use the year-specific page)");
  assert.equal(raw.includes("compare-memberships"), false, "Redirecting URL compare-memberships must not be used");
  assert.equal(raw.includes("developer.apple.com/download/all"), false, "Sign-in redirecting URL download/all must not be used");
  assert.equal(raw.includes("swift.org/documentation"), false, "Meta-refresh URL swift.org/documentation must not be used");
  assert.equal(raw.includes("developer.apple.com/swiftui/"), false, "Redirecting URL developer.apple.com/swiftui/ must not be used (use /documentation/swiftui)");
  assert.equal(raw.includes("developer.apple.com/swift-playground"), false, "Redirecting URL developer.apple.com/swift-playground must not be used (use the App Store page)");

  assert.equal(/@ml-mightylink\.com/i.test(raw), false, "Employee email domain must not appear");
  assert.equal(/\b0\d{1,3}-\d{2,4}-\d{4}\b/.test(raw), false, "Raw phone number must not appear");
});

test(
  "ios-info external URLs return HTTP 200 at their final URL with a non-empty title (live GET)",
  { timeout: 420000, skip: process.env.LIVE_URL_CHECK !== "1" && "外部サイトの実測は LIVE_URL_CHECK=1 のときだけ実行（check-external-links.yml）" },
  async () => {
    const mod = await loadData();
    const urls = [...new Set(collectUrls(mod))];
    assert.ok(urls.length >= 36, `Expected at least 36 unique external URLs, got ${urls.length}`);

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
          res = await fetch(url, {
            redirect: "follow",
            headers: {
              "user-agent":
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
              accept: "text/html,application/xhtml+xml",
            },
          });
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

test("ios-info page enforces WAI-ARIA APG, safe inline code, and button hygiene", () => {
  const pageSrc = fs.readFileSync(path.join(rootDir, "src", "app", "ios-info", "page.tsx"), "utf8");

  assertAllButtonsHaveTypeButton(pageSrc, "src/app/ios-info/page.tsx");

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
    "ios-tablist-container",
    "工事中",
    'href="/claude-code-info"',
    'href="/codex-info"',
  ]) {
    assert.ok(pageSrc.includes(token), `ios-info/page.tsx missing required token: ${token}`);
  }
});

test("ios-info is registered in route-metadata SSOT, layout, feature-status, navigation, and search surfaces", () => {
  const layoutSrc = fs.readFileSync(path.join(rootDir, "src", "app", "ios-info", "layout.tsx"), "utf8");
  assert.match(layoutSrc, /export const metadata:\s*Metadata\s*=\s*getRouteMetadata\("\/ios-info"\)/);

  const metaSrc = fs.readFileSync(path.join(rootDir, "src", "data", "route-metadata.ts"), "utf8");
  assert.ok(metaSrc.includes('"/ios-info"'), "route-metadata.ts missing /ios-info");
  assert.match(metaSrc, /"\/ios-info":\s*\{\s*title:\s*"iOS 情報局"/, "route-metadata.ts must title /ios-info as iOS 情報局");
  // 既存ハブと共存すること
  assert.ok(metaSrc.includes('"/claude-code-info"'), "route-metadata.ts must keep /claude-code-info");
  assert.ok(metaSrc.includes('"/codex-info"'), "route-metadata.ts must keep /codex-info");

  // 未検証機能として正直に登録されていること（isVerified: false を単一レコード内に限定して検査）
  const featureSrc = fs.readFileSync(path.join(rootDir, "src", "data", "feature-status.ts"), "utf8");
  assert.match(
    featureSrc,
    /id:\s*"ios-info"[^}]*?isVerified:\s*false/,
    "feature-status.ts must register ios-info with isVerified: false"
  );
  assert.match(
    featureSrc,
    /id:\s*"ios-info"[^}]*?currentBadge:\s*"🚧 工事中"/,
    "feature-status.ts must register ios-info with the under-construction badge"
  );

  const navSrc = fs.readFileSync(path.join(rootDir, "src", "data", "navigation.ts"), "utf8");
  assert.match(
    navSrc,
    /href:\s*"\/ios-info"[^}]*?badge:\s*"🚧 工事中"/,
    "navigation.ts must link /ios-info with the under-construction badge"
  );

  // 検索・発見導線（コマンドパレット / 総合検索 / 目的別ナビ / 使い方ハブ）にも登録されていること
  const paletteSrc = fs.readFileSync(path.join(rootDir, "src", "components", "CommandPalette.tsx"), "utf8");
  assert.ok(paletteSrc.includes('href: "/ios-info"'), "CommandPalette.tsx must link /ios-info");

  const omniSrc = fs.readFileSync(path.join(rootDir, "src", "components", "SiteOmnisearch.tsx"), "utf8");
  assert.ok(omniSrc.includes('href: "/ios-info"'), "SiteOmnisearch.tsx must link /ios-info");

  const purposeSrc = fs.readFileSync(path.join(rootDir, "src", "components", "PurposeJump.tsx"), "utf8");
  assert.match(
    purposeSrc,
    /href:\s*"\/ios-info"[^}]*?badge:\s*"🚧 工事中"/,
    "PurposeJump.tsx must link /ios-info with the under-construction badge"
  );

  const howToSrc = fs.readFileSync(path.join(rootDir, "src", "app", "how-to", "page.tsx"), "utf8");
  assert.ok(howToSrc.includes('href: "/ios-info"'), "how-to/page.tsx must link /ios-info");
  assert.ok(howToSrc.includes('href="/ios-info"'), "how-to/page.tsx quick links must link /ios-info");
});
