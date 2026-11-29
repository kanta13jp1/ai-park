import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";

const rootDir = process.cwd();

async function loadData() {
  const dataPath = path.join(rootDir, "src", "data", "shikaku-info.ts");
  return import(pathToFileURL(dataPath).href);
}

function collectLinks(mod) {
  const links = [];
  for (const category of mod.shikakuCategories) {
    for (const cert of category.certifications) {
      links.push(...cert.examLinks, ...cert.studyLinks);
    }
  }
  return links;
}

test("shikaku-info data has 5 categories in the approved order with 16 certifications", async () => {
  const mod = await loadData();

  assert.deepEqual(
    mod.shikakuCategories.map((c) => c.name),
    ["法務", "税務", "財務", "経理", "その他"],
    "categories must be 法務/税務/財務/経理/その他 in order"
  );
  assert.deepEqual(
    mod.shikakuCategories.map((c) => c.certifications.length),
    [5, 2, 3, 3, 3],
    "certification counts per category"
  );

  const allCerts = mod.shikakuCategories.flatMap((c) => c.certifications);
  assert.equal(allCerts.length, 16);

  const expectedNames = [
    "行政書士",
    "司法書士",
    "宅地建物取引士（宅建士）",
    "ビジネス実務法務検定試験（ビジネス法務検定）",
    "知的財産管理技能検定",
    "税理士",
    "税務会計能力検定",
    "FP技能士（ファイナンシャル・プランニング技能検定）",
    "証券アナリスト（CMA）",
    "DCプランナー",
    "日商簿記検定",
    "建設業経理士検定",
    "給与計算実務能力検定",
    "中小企業診断士",
    "社会保険労務士",
    "ITパスポート",
  ];
  assert.deepEqual(
    allCerts.map((c) => c.name),
    expectedNames,
    "certification lineup must match the approved composition"
  );

  const seenIds = new Set();
  for (const cert of allCerts) {
    assert.ok(typeof cert.id === "string" && cert.id.trim().length > 0, "cert id");
    assert.ok(!seenIds.has(cert.id), `duplicate cert id: ${cert.id}`);
    seenIds.add(cert.id);
    assert.ok(cert.organizer.trim().length > 0, `${cert.id}: organizer`);
    assert.ok(cert.description.trim().length > 0, `${cert.id}: description`);
    assert.ok(!/`/.test(cert.name), `${cert.id}: name must not contain raw backticks`);
    assert.ok(!/`/.test(cert.description), `${cert.id}: description must not contain raw backticks`);
  }

  // リンク未掲載は税務会計能力検定のみ（公式サイトが HTTP 403 で実測不可のため）。
  // それ以外の15資格は試験情報・学習コンテンツの公式リンクを最低1件ずつ持つこと。
  for (const cert of allCerts) {
    if (cert.id === "zeimu-kaikei") {
      assert.equal(cert.examLinks.length, 0, "zeimu-kaikei must not carry unverified links");
      assert.equal(cert.studyLinks.length, 0, "zeimu-kaikei must not carry unverified links");
      assert.ok(cert.note && cert.note.includes("403"), "zeimu-kaikei must explain the missing links");
    } else {
      assert.ok(cert.examLinks.length >= 1, `${cert.id}: needs at least one exam link`);
      assert.ok(cert.studyLinks.length >= 1, `${cert.id}: needs at least one study link`);
    }
  }
});

test("shikaku-info external URLs are HTTPS, whitespace-free, unique, and avoid unverifiable hosts", async () => {
  const mod = await loadData();
  const raw = fs.readFileSync(path.join(rootDir, "src", "data", "shikaku-info.ts"), "utf8");

  const links = collectLinks(mod);
  assert.ok(links.length >= 30, `Expected at least 30 official links, got ${links.length}`);

  const seen = new Set();
  for (const link of links) {
    assert.ok(typeof link.href === "string" && !/\s/.test(link.href), `URL contains whitespace: "${link.href}"`);
    const parsed = new URL(link.href);
    assert.equal(parsed.protocol, "https:", `Non-HTTPS URL: ${link.href}`);
    assert.ok(link.label.trim().length > 0, `Empty link label for ${link.href}`);
    assert.ok(!seen.has(link.href), `Duplicate URL: ${link.href}`);
    seen.add(link.href);
  }

  // 確認環境から HTTP 403 で遮断され実測できなかった全経サイトはリンクに使わない（回帰防止）
  assert.equal(raw.includes("zenkei.or.jp/exam"), false, "Unverifiable zenkei.or.jp exam URLs must not be used as links");
  assert.equal(/@ml-mightylink\.com/i.test(raw), false, "Employee email domain must not appear");
  assert.equal(/\b0\d{1,3}-\d{2,4}-\d{4}\b/.test(raw), false, "Raw phone number must not appear");
});

test(
  "shikaku-info external URLs return HTTP 200 at their final URL with a non-empty title (live GET)",
  { timeout: 240000 },
  async () => {
    const mod = await loadData();
    const urls = [...new Set(collectLinks(mod).map((l) => l.href))];
    assert.ok(urls.length >= 30, `Expected at least 30 unique external URLs, got ${urls.length}`);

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

test("shikaku-info page renders categories, honest construction notice, and safe external links", () => {
  const pageSrc = fs.readFileSync(path.join(rootDir, "src", "app", "shikaku-info", "page.tsx"), "utf8");

  for (const token of [
    "HeroBanner",
    "UnderConstructionAlert",
    "工事中",
    "shikakuCategories",
    "shikakuOverview",
    'target="_blank"',
    'rel="noopener noreferrer"',
    '"/ipa-info"',
    'aria-label="資格カテゴリ"',
    "aria-labelledby",
  ]) {
    assert.ok(pageSrc.includes(token), `shikaku-info/page.tsx missing required token: ${token}`);
  }

  // <button> を使う場合は type="button" を必須とする（現状はアンカーリンクのみで構成）
  for (const m of pageSrc.matchAll(/<button\b[^>]*>/g)) {
    assert.match(m[0], /\btype="button"/, `button missing type="button": ${m[0]}`);
  }
});

test("shikaku-info is registered in route-metadata SSOT and layout", () => {
  const layoutSrc = fs.readFileSync(path.join(rootDir, "src", "app", "shikaku-info", "layout.tsx"), "utf8");
  assert.match(layoutSrc, /export const metadata:\s*Metadata\s*=\s*getRouteMetadata\("\/shikaku-info"\)/);

  const metaSrc = fs.readFileSync(path.join(rootDir, "src", "data", "route-metadata.ts"), "utf8");
  assert.ok(metaSrc.includes('"/shikaku-info"'), "route-metadata.ts missing /shikaku-info");
  assert.ok(metaSrc.includes("資格情報局"), "route-metadata.ts missing 資格情報局 title");
  // 既存ハブの登録が残っていること（共存確認）
  assert.ok(metaSrc.includes('"/codex-info"'), "route-metadata.ts must keep /codex-info");
  assert.ok(metaSrc.includes('"/claude-code-info"'), "route-metadata.ts must keep /claude-code-info");
  assert.ok(metaSrc.includes('"/muse-info"'), "route-metadata.ts must keep /muse-info");
  assert.ok(metaSrc.includes('"/ipa-info"'), "route-metadata.ts must keep /ipa-info");
});
