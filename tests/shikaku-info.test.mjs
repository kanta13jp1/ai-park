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
  // 2026-12-11 実測で 301 リダイレクトが確認された旧 URL は使用禁止（/exam/other/ が最終遷移先）
  assert.equal(raw.includes("retio.or.jp/exam/past_ques_ans"), false, "Redirecting URL retio.or.jp/exam/past_ques_ans must not be used (use /exam/other/)");
  assert.equal(/@ml-mightylink\.com/i.test(raw), false, "Employee email domain must not appear");
  assert.equal(/\b0\d{1,3}-\d{2,4}-\d{4}\b/.test(raw), false, "Raw phone number must not appear");
});

test(
  "shikaku-info external URLs return HTTP 200 at their final URL with a non-empty title (live GET)",
  { timeout: 360000, skip: process.env.LIVE_URL_CHECK !== "1" && "外部サイトの実測は LIVE_URL_CHECK=1 のときだけ実行（check-external-links.yml）" },
  async () => {
    const mod = await loadData();
    const urls = [...new Set(collectLinks(mod).map((l) => l.href))];
    assert.ok(urls.length >= 30, `Expected at least 30 unique external URLs, got ${urls.length}`);

    const failures = [];
    const warnings = [];
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    // ホスト別の許容（2026-12-19 実測に基づく。いずれもリンク先の内容自体が
    // 正しいことを確認済みで、恒常仕様・公式運用によるもの）:
    // - www.keiri-kentei.jp: サイト全体がフレーム構成で <title> を持たない
    //   恒常仕様のため、<title> 空を許容する（HTTP 200 かつ URL 不変は必須）。
    // - www.retio.or.jp: 期間依存で同一ホスト内の告知（sorry）ページへ
    //   切り替える公式運用のため、同一ホスト内リダイレクトを許容し、
    //   最終ページの HTTP 200 のみを確認する。
    const TITLE_OPTIONAL_HOSTS = new Set(["www.keiri-kentei.jp"]);
    const SAME_HOST_REDIRECT_HOSTS = new Set(["www.retio.or.jp"]);
    for (const url of urls) {
      // Transient 429/5xx (rate limit / overloaded host) are retried up to 3
      // attempts with backoff (5s, 10s), then tolerated as a warning; HTTP 403
      // under CI === "true" (datacenter IP WAF blocks such as www.nta.go.jp) is
      // also logged as a warning. 404/410, redirects, empty <title>, network
      // errors, and local non-CI 403 still fail.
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
      if (res.status === 403 && process.env.CI === "true") {
        warnings.push(`${url}: HTTP 403 (CI datacenter WAF block tolerated as warning)`);
        continue;
      }
      try {
        const html = await res.text();
        const title = (html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1] ?? "").trim();
        const host = new URL(url).hostname;
        const sameHostRedirect = res.url !== url && new URL(res.url).hostname === host;
        if (res.status !== 200) failures.push(`${url}: HTTP ${res.status}`);
        else if (res.url !== url && !(SAME_HOST_REDIRECT_HOSTS.has(host) && sameHostRedirect))
          failures.push(`${url}: redirected to ${res.url}`);
        else if (!title && !TITLE_OPTIONAL_HOSTS.has(host) && !(SAME_HOST_REDIRECT_HOSTS.has(host) && sameHostRedirect))
          failures.push(`${url}: empty <title>`);
      } catch (err) {
        failures.push(`${url}: fetch error ${err.message}`);
      }
    }
    if (warnings.length > 0) {
      console.warn(`Live URL warnings (tolerated transient 429/5xx or CI WAF 403):\n${warnings.join("\n")}`);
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

async function loadStudy() {
  const studyPath = path.join(rootDir, "src", "data", "shikaku-study.ts");
  return import(pathToFileURL(studyPath).href);
}

test("shikaku study content (AWS-hub format) covers all 16 certifications with steps, domains, topics", async () => {
  const mod = await loadData();
  const study = await loadStudy();

  const certIds = mod.shikakuCategories.flatMap((c) => c.certifications.map((cert) => cert.id));
  assert.equal(study.shikakuStudyContents.length, 16, "study content must cover 16 certifications");

  const seen = new Set();
  for (const content of study.shikakuStudyContents) {
    assert.ok(certIds.includes(content.certId), `study content for unknown cert: ${content.certId}`);
    assert.ok(!seen.has(content.certId), `duplicate study content: ${content.certId}`);
    seen.add(content.certId);
    assert.ok(study.shikakuStudyByCertId[content.certId] === content, `index missing: ${content.certId}`);

    assert.ok(content.basis.trim().length > 0, `${content.certId}: basis (official source) required`);
    assert.ok(content.steps.length >= 3, `${content.certId}: needs at least 3 study steps`);
    content.steps.forEach((s, i) => {
      assert.equal(s.step, i + 1, `${content.certId}: steps must be numbered from 1`);
      assert.ok(s.title.trim().length > 0 && s.detail.trim().length > 0, `${content.certId}: step text`);
    });

    assert.ok(content.domains.length >= 3, `${content.certId}: needs at least 3 domains`);
    const domainIds = new Set();
    const topicIds = new Set();
    content.domains.forEach((domain, i) => {
      assert.equal(domain.number, i + 1, `${content.certId}: domains numbered from 1`);
      assert.ok(!domainIds.has(domain.id), `${content.certId}: duplicate domain id ${domain.id}`);
      domainIds.add(domain.id);
      assert.ok(domain.title.trim().length > 0 && domain.summary.trim().length > 0, `${content.certId}/${domain.id}: domain text`);
      assert.ok(domain.topics.length >= 1, `${content.certId}/${domain.id}: needs topics`);
      for (const topic of domain.topics) {
        assert.ok(!topicIds.has(topic.id), `${content.certId}: duplicate topic id ${topic.id}`);
        topicIds.add(topic.id);
        assert.ok(topic.subjects.length >= 1, `${content.certId}/${topic.id}: subjects required`);
        assert.ok(topic.keyPoints.length >= 2, `${content.certId}/${topic.id}: needs at least 2 key points`);
        assert.ok(topic.examTip.trim().length > 0, `${content.certId}/${topic.id}: examTip required`);
        for (const text of [topic.title, topic.examTip, ...topic.keyPoints]) {
          assert.ok(!/`/.test(text), `${content.certId}/${topic.id}: raw backtick in study text`);
        }
      }
    });
  }
  assert.deepEqual([...seen].sort(), [...certIds].sort(), "study content cert ids must match the 16 certifications");
});

test("shikaku practice questions exist for the 5 major certifications and are well-formed with sources", async () => {
  const study = await loadStudy();
  const majors = ["nissho-boki", "takken", "gyoseishoshi", "fp-ginoushi", "it-passport"];

  let total = 0;
  for (const content of study.shikakuStudyContents) {
    const questions = content.questions ?? [];
    if (majors.includes(content.certId)) {
      assert.ok(questions.length >= 4, `${content.certId}: major cert needs at least 4 practice questions`);
    }
    const domainIds = new Set(content.domains.map((d) => d.id));
    const questionIds = new Set();
    for (const q of questions) {
      total += 1;
      assert.ok(!questionIds.has(q.id), `${content.certId}: duplicate question id ${q.id}`);
      questionIds.add(q.id);
      assert.ok(domainIds.has(q.domainId), `${q.id}: domainId must reference an existing domain`);
      assert.ok(["基礎", "標準", "応用"].includes(q.difficulty), `${q.id}: difficulty`);
      assert.equal(q.selectCount, 1, `${q.id}: selectCount`);
      assert.ok(q.question.trim().length > 0, `${q.id}: question text`);
      assert.ok(q.options.length >= 4, `${q.id}: needs at least 4 options`);
      assert.ok(q.options.every((o) => o.trim().length > 0), `${q.id}: options must be non-empty`);
      assert.equal(q.correctIndices.length, q.selectCount, `${q.id}: correctIndices length`);
      for (const idx of q.correctIndices) {
        assert.ok(Number.isInteger(idx) && idx >= 0 && idx < q.options.length, `${q.id}: correctIndex out of range`);
      }
      assert.ok(q.explanation.trim().length > 0, `${q.id}: explanation required`);
      assert.ok(q.keywords.length >= 1, `${q.id}: keywords required`);
      assert.ok(q.source.trim().length > 0, `${q.id}: source attribution required`);
      assert.ok(!/`/.test(q.question) && !/`/.test(q.explanation), `${q.id}: raw backtick in question text`);
    }
    for (const pitfall of content.pitfalls ?? []) {
      assert.ok(pitfall.trap.trim().length > 0, `${content.certId}: pitfall trap`);
      assert.ok(pitfall.whyWrong.trim().length > 0, `${content.certId}: pitfall whyWrong`);
      assert.ok(pitfall.correctApproach.trim().length > 0, `${content.certId}: pitfall correctApproach`);
    }
  }
  assert.ok(total >= 20, `Expected at least 20 practice questions in total, got ${total}`);
});

test("shikaku-info page renders the study content sections", () => {
  const pageSrc = fs.readFileSync(path.join(rootDir, "src", "app", "shikaku-info", "page.tsx"), "utf8");
  for (const token of [
    "shikakuStudyByCertId",
    "StudyContentBlock",
    "学習ステップ",
    "出題分野と単元・要点",
    "確認問題",
    "解答・解説を見る",
    "試験のコツ",
  ]) {
    assert.ok(pageSrc.includes(token), `shikaku-info/page.tsx missing study-content token: ${token}`);
  }
});
