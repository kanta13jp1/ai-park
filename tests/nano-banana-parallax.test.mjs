import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const rootDir = process.cwd();
const read = (relativePath) =>
  fs.readFileSync(path.join(rootDir, relativePath), "utf8");

const expectedImages = [
  "s1-scene-3840.webp",
  "s1-mid-3840.webp",
  "s1-near-3840.webp",
  "s2-scene-3840.webp",
  "s2-mid-3840.webp",
  "s2-near-3840.webp",
  "s3-scene-3840.webp",
  "s3-mid-3840.webp",
  "s3-near-3840.webp",
];

test("nano-banana-parallax is registered in metadata, layout, feature status, navigation, and search", () => {
  const metadata = read("src/data/route-metadata.ts");
  assert.match(
    metadata,
    /"\/nano-banana-parallax":\s*\{[^}]*?title:\s*"Nano Banana 3 パララックスPoC"[^}]*?description:/,
  );

  const layout = read("src/app/nano-banana-parallax/layout.tsx");
  assert.match(
    layout,
    /export const metadata:\s*Metadata\s*=\s*getRouteMetadata\("\/nano-banana-parallax"\)/,
  );

  const featureStatus = read("src/data/feature-status.ts");
  assert.match(
    featureStatus,
    /id:\s*"nano-banana-parallax"[^}]*?href:\s*"\/nano-banana-parallax"[^}]*?isVerified:\s*false[^}]*?status:\s*"poc_sample"[^}]*?currentBadge:\s*"🧪 PoC中"/,
  );

  const navigation = read("src/data/navigation.ts");
  assert.match(
    navigation,
    /href:\s*"\/nano-banana-parallax"[^}]*?badge:\s*"🧪 PoC中"/,
  );

  for (const relativePath of [
    "src/components/CommandPalette.tsx",
    "src/components/SiteOmnisearch.tsx",
  ]) {
    assert.ok(
      read(relativePath).includes('href: "/nano-banana-parallax"'),
      `${relativePath} must link /nano-banana-parallax`,
    );
  }
});

test("nano-banana-parallax ships exactly the measured nine WebP layers through basePath", () => {
  const imageDir = path.join(rootDir, "public/images/nano-banana-parallax");
  const actualImages = fs
    .readdirSync(imageDir)
    .filter((name) => name.endsWith(".webp"))
    .sort();
  assert.deepEqual(actualImages, [...expectedImages].sort());

  const totalBytes = expectedImages.reduce(
    (sum, name) => sum + fs.statSync(path.join(imageDir, name)).size,
    0,
  );
  assert.equal(totalBytes, 5_977_576);

  const component = read(
    "src/components/nano-banana-parallax/ParallaxExperience.tsx",
  );
  for (const name of expectedImages) {
    assert.ok(component.includes(`file: "${name}"`), `missing layer ${name}`);
  }
  assert.ok(
    component.includes(
      "`${basePath}/images/nano-banana-parallax/${layer.file}`",
    ),
    "public images must be referenced through the shared basePath",
  );
});

test("nano-banana-parallax contains measured PoC facts and no fictional facility or booking content", () => {
  const page = read("src/app/nano-banana-parallax/page.tsx");
  const component = read(
    "src/components/nano-banana-parallax/ParallaxExperience.tsx",
  );
  const css = read(
    "src/components/nano-banana-parallax/ParallaxExperience.module.css",
  );
  const combined = `${page}\n${component}\n${css}`;

  for (const token of [
    "2026-12-10",
    "gemini-nano-banana-3",
    "nano-banana-parallax",
    "qa_result.txt",
    "qa_log.txt",
    "qa_report.json",
    "3シーン × 3層",
    "5,977,576バイト",
    "キャプチャ18点",
    "コントラスト10/10",
    "3840 × 2160",
    "実在する施設の案内や、申込を受け付けるページではありません",
  ]) {
    assert.ok(combined.includes(token), `missing measured or honesty token: ${token}`);
  }

  const forbidden = [
    "軽井沢",
    "森の匠通り",
    "12-4",
    "開館日時",
    "毎週 金・土・日曜",
    "10:00 - 18:00",
    "各回 4名",
    "約120分",
    "制作体験",
    "工房見学",
    "予約",
    "山田 太郎",
    "2026-12-19",
    "<dialog",
    "<form",
    "$1.0",
    "生成コストは",
  ];
  for (const token of forbidden) {
    assert.equal(
      combined.includes(token),
      false,
      `fictional or unmeasured content must not ship: ${token}`,
    );
  }

  assert.doesNotMatch(combined, /https?:\/\//, "the PoC page must not add external URLs");
});

test("nano-banana-parallax keeps scroll, pointer, reduced-motion, and keyboard controls accessible", () => {
  const component = read(
    "src/components/nano-banana-parallax/ParallaxExperience.tsx",
  );
  const css = read(
    "src/components/nano-banana-parallax/ParallaxExperience.module.css",
  );

  for (const token of [
    'window.matchMedia("(prefers-reduced-motion: reduce)")',
    'window.addEventListener("scroll"',
    'stage.addEventListener("pointermove"',
    'role="group"',
    'aria-label="パララックスの場面へ移動"',
    "aria-pressed={staticMode}",
    'type="button"',
    "alt: \"雪の森に建つ木造工房の外観と暖かい窓明かり\"",
  ]) {
    assert.ok(component.includes(token), `missing accessibility token: ${token}`);
  }

  assert.ok(css.includes("position: sticky"));
  assert.ok(css.includes("@container (max-width: 700px)"));
  assert.ok(css.includes("@media (prefers-reduced-motion: reduce)"));
  assert.equal(component.includes("useSearchParams"), false);
});
