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
  const dataPath = path.join(rootDir, "src", "data", "muse-info.ts");
  return import(pathToFileURL(dataPath).href);
}

function collectUrls(mod) {
  return [
    mod.museOverview.docUrl,
    ...mod.museAccess.map((a) => a.docUrl),
    ...mod.museCapabilities.map((c) => c.docUrl),
    ...mod.museSecurityPoints.map((s) => s.docUrl),
    ...mod.officialDocLinks.map((l) => l.href),
  ];
}

test("muse-info data arrays satisfy minimum counts, unique IDs, and schema constraints", async () => {
  const mod = await loadData();

  assert.ok(mod.museOverview && mod.museOverview.name === "Muse");
  assert.ok(mod.museOverview.provider === "Meta");
  assert.ok(Array.isArray(mod.museOverview.keyPoints) && mod.museOverview.keyPoints.length >= 5);
  assert.ok(Array.isArray(mod.museAccess) && mod.museAccess.length >= 4);
  assert.ok(Array.isArray(mod.museCapabilities) && mod.museCapabilities.length >= 7);
  assert.ok(Array.isArray(mod.museSecurityPoints) && mod.museSecurityPoints.length >= 7);
  assert.ok(Array.isArray(mod.musePlans) && mod.musePlans.length === 3);
  assert.ok(Array.isArray(mod.museFaqs) && mod.museFaqs.length >= 8);
  assert.ok(Array.isArray(mod.officialDocLinks) && mod.officialDocLinks.length >= 2);

  assertUniqueNonEmptyIds(mod.museAccess, "id", "museAccess");
  assertUniqueNonEmptyIds(mod.museCapabilities, "id", "museCapabilities");
  assertUniqueNonEmptyIds(mod.museSecurityPoints, "id", "museSecurityPoints");
  assertUniqueNonEmptyIds(mod.musePlans, "id", "musePlans");
  assertUniqueNonEmptyIds(mod.museFaqs, "id", "museFaqs");
  assertUniqueNonEmptyIds(mod.officialDocLinks, "href", "officialDocLinks");

  const validCategories = new Set(["タスク実行", "目標・計画", "連携・決済", "記憶・提案", "コミュニケーション"]);
  for (const c of mod.museCapabilities) {
    assert.ok(validCategories.has(c.category), `Invalid capability category in ${c.id}`);
    assert.ok(c.summary && c.docUrl, `Missing fields in capability ${c.id}`);
    assert.ok(Array.isArray(c.details) && c.details.length >= 3, `Capability ${c.id} needs >= 3 details`);
  }

  // プランは公式ヘルプ記載の3プラン（無料 / Power / Maximum）と一致すること
  assert.deepEqual(
    mod.musePlans.map((p) => p.id),
    ["free", "power", "maximum"],
    "musePlans must list free, power, and maximum"
  );
  for (const p of mod.musePlans) {
    assert.ok(p.price.trim().length > 0 && p.weeklyAllowance.trim().length > 0, `${p.id}: price/allowance`);
  }

  for (const s of mod.museSecurityPoints) {
    assert.ok(s.title && s.description && s.docUrl, `Missing fields in security point ${s.id}`);
  }
  for (const f of mod.museFaqs) {
    assert.ok(f.question && f.answer, `Missing fields in faq ${f.id}`);
  }
});

test("muse-info external URLs use only the verified Meta Newsroom host and avoid unverifiable link targets", async () => {
  const mod = await loadData();
  const raw = fs.readFileSync(path.join(rootDir, "src", "data", "muse-info.ts"), "utf8");

  // 自動取得で HTTP 200・最終URL・タイトルまで実測できた about.fb.com（Meta ニュースルーム）のみをリンク対象とする。
  // ai.meta.com / www.meta.com は自動取得で 400 を返すためリンクには含めない（出典としてコメントにのみ明記）。
  // muse.ai は本検証環境から取得できないため、リンク対象には含めない。
  const allowedHosts = new Set(["about.fb.com"]);

  const urls = collectUrls(mod);
  for (const url of urls) {
    assert.ok(typeof url === "string" && !/\s/.test(url), `URL contains whitespace: "${url}"`);
    const parsed = new URL(url);
    assert.equal(parsed.protocol, "https:", `Non-HTTPS URL: ${url}`);
    assert.ok(allowedHosts.has(parsed.hostname), `Unexpected doc host in ${url}`);
  }
  assertUniqueNonEmptyIds(mod.officialDocLinks, "href", "officialDocLinks");

  assert.equal(raw.includes("https://muse.ai"), false, "muse.ai must not be used as a link target");
  assert.ok(raw.includes("/claude-code-info"), "muse-info.ts must point readers to the Claude Code hub at /claude-code-info");
  assert.equal(raw.includes("Muse 情報局"), false, "The Claude Code hub title must not be shortened to Muse 情報局");

  assert.equal(/@ml-mightylink\.com/i.test(raw), false, "Employee email domain must not appear");
  assert.equal(/\b0\d{1,3}-\d{2,4}-\d{4}\b/.test(raw), false, "Raw phone number must not appear");
});

test(
  "muse-info external URLs return HTTP 200 at their final URL with a non-empty title (live GET)",
  { timeout: 180000, skip: process.env.LIVE_URL_CHECK !== "1" && "外部サイトの実測は LIVE_URL_CHECK=1 のときだけ実行（check-external-links.yml）" },
  async () => {
    const mod = await loadData();
    const urls = [...new Set(collectUrls(mod))];
    assert.ok(urls.length >= 2, `Expected at least 2 unique external URLs, got ${urls.length}`);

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

test("muse-info page enforces WAI-ARIA APG and button hygiene", () => {
  const pageSrc = fs.readFileSync(path.join(rootDir, "src", "app", "muse-info", "page.tsx"), "utf8");

  assertAllButtonsHaveTypeButton(pageSrc, "src/app/muse-info/page.tsx");

  for (const token of [
    'role="tablist"',
    'role="tab"',
    "aria-selected",
    "aria-controls",
    'role="tabpanel"',
    "aria-labelledby",
    "aria-pressed",
    "aria-expanded",
    "ArrowRight",
    "ArrowLeft",
    "Home",
    "End",
    "min-w-[640px]",
    "whitespace-nowrap",
    "UnderConstructionAlert",
    'scope="col"',
    '<caption className="sr-only">',
    "mu-tablist-container",
    "tabIndex={selected ? 0 : -1}",
    "工事中",
  ]) {
    assert.ok(pageSrc.includes(token), `muse-info/page.tsx missing required token: ${token}`);
  }
});

test("muse-info is registered in route-metadata SSOT, layout, feature-status, and navigation; claude-code-info coexists", () => {
  const layoutSrc = fs.readFileSync(path.join(rootDir, "src", "app", "muse-info", "layout.tsx"), "utf8");
  assert.match(layoutSrc, /export const metadata:\s*Metadata\s*=\s*getRouteMetadata\("\/muse-info"\)/);

  const metaSrc = fs.readFileSync(path.join(rootDir, "src", "data", "route-metadata.ts"), "utf8");
  assert.ok(metaSrc.includes('"/muse-info"'), "route-metadata.ts missing /muse-info");
  assert.match(metaSrc, /"\/muse-info":\s*\{\s*title:\s*"Muse 情報局"/, "route-metadata.ts must title /muse-info as Muse 情報局");
  // 既存の Anthropic Claude Code ハブと共存すること（旧 /claude-info は廃止済み）
  assert.ok(metaSrc.includes('"/claude-code-info"'), "route-metadata.ts must keep /claude-code-info");
  assert.equal(metaSrc.includes('"/claude-info"'), false, "route-metadata.ts must not keep the legacy /claude-info route");

  const featureSrc = fs.readFileSync(path.join(rootDir, "src", "data", "feature-status.ts"), "utf8");
  assert.match(
    featureSrc,
    /id:\s*"muse-info"[^}]*?isVerified:\s*false/,
    "feature-status.ts must register muse-info with isVerified: false"
  );
  assert.match(
    featureSrc,
    /id:\s*"muse-info"[^}]*?currentBadge:\s*"🚧 工事中"/,
    "feature-status.ts must register muse-info with the under-construction badge"
  );

  const navSrc = fs.readFileSync(path.join(rootDir, "src", "data", "navigation.ts"), "utf8");
  assert.match(
    navSrc,
    /href:\s*"\/muse-info"[^}]*?badge:\s*"🚧 工事中"/,
    "navigation.ts must link /muse-info with the under-construction badge"
  );

  // Claude Code ハブが各レジストリに登録されていること
  for (const file of ["src/data/route-metadata.ts", "src/data/feature-status.ts", "src/data/navigation.ts"]) {
    const src = fs.readFileSync(path.join(rootDir, file), "utf8");
    assert.equal(src.includes("claude-code-info"), true, `${file} must reference claude-code-info`);
  }
});
