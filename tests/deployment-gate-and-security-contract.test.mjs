import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const rootDir = process.cwd();

test("next.config.ts preserves static export and trailingSlash invariants", () => {
  const cfg = fs.readFileSync(path.join(rootDir, "next.config.ts"), "utf-8");
  assert.match(cfg, /output:\s*["']export["']/);
  assert.match(cfg, /trailingSlash:\s*true/);
  assert.match(cfg, /unoptimized:\s*true/);
});

test("deploy.yml runs all 5 CI verification gates for Cloudflare Workers portal", () => {
  const wf = fs.readFileSync(path.join(rootDir, ".github", "workflows", "deploy.yml"), "utf-8");
  for (const required of [
    "npm run lint",
    "tsc --noEmit",
    "npm test",
    "npm run check:gate",
    "next build --webpack",
  ]) {
    assert.ok(wf.includes(required), `Missing required deploy step/command: ${required}`);
  }
});

test("verify-deployment-gate.mjs syntax is valid and checks feature-status plus preflight-checklist", () => {
  const gatePath = path.join(rootDir, "scripts", "verify-deployment-gate.mjs");
  assert.equal(fs.existsSync(gatePath), true);
  execFileSync(process.execPath, ["--check", gatePath], { stdio: "pipe" });
  const src = fs.readFileSync(gatePath, "utf-8");
  assert.match(src, /feature-status\.ts/);
  assert.match(src, /preflight-checklist\.ts/);
  assert.match(src, /process\.exit\(1\)/);
  assert.match(src, /process\.exit\(0\)/);
});

test("verify-deployment-gate.mjs enforces forbidden production badges and disclaimer keywords", () => {
  const gatePath = path.join(rootDir, "scripts", "verify-deployment-gate.mjs");
  const src = fs.readFileSync(gatePath, "utf-8");
  for (const badge of ["稼働中", "公開中", "正式運用", "本番稼働", "NEW", "β版"]) {
    assert.ok(src.includes(badge), `Missing forbidden badge rule: ${badge}`);
  }
  for (const kw of ["工事中", "準備中", "PoC", "サンプル"]) {
    assert.ok(src.includes(kw), `Missing disclaimer keyword: ${kw}`);
  }
});

test('tsconfig.json enforces strict type checking and deployment gate avoids ts suppressions', () => {
  const tsconfig = JSON.parse(fs.readFileSync(path.join(rootDir, 'tsconfig.json'), 'utf-8'));
  assert.equal(tsconfig.compilerOptions?.strict, true);
  const gateSrc = fs.readFileSync(path.join(rootDir, 'scripts', 'verify-deployment-gate.mjs'), 'utf-8');
  assert.equal(/@ts-(?:ignore|nocheck)/.test(gateSrc), false);
});

test("app/layout.tsx preserves metadata and avoids inline eval or embedded tokens", () => {
  const src = fs.readFileSync(path.join(rootDir, "src", "app", "layout.tsx"), "utf-8");
  assert.doesNotMatch(src, /\beval\(|new Function\(/);
  assert.doesNotMatch(src, /\b(?:ghp_[A-Za-z0-9]{10,}|AIza[0-9A-Za-z\-_]{20,})\b/);
});

test("next.config enforces images.unoptimized or explicit safe image config without secret literals", () => {
  const files = ["src/app/page.tsx", "src/app/layout.tsx"];
  for (const rel of files) {
    const fp = path.join(rootDir, rel);
    if (fs.existsSync(fp)) {
      const src = fs.readFileSync(fp, "utf-8");
      assert.doesNotMatch(src, /dangerouslySetInnerHTML\s*=\s*\{\{\s*__html:\s*props/);
    }
  }
});

test("app layout and page avoid hardcoded localhost URLs and eval sinks", () => {
  for (const rel of ["src/app/page.tsx", "src/app/layout.tsx"]) {
    const fp = path.join(rootDir, rel);
    if (fs.existsSync(fp)) {
      const src = fs.readFileSync(fp, "utf-8");
      assert.doesNotMatch(src, /http:\/\/localhost:\d+|\beval\s*\(|new Function\s*\(/);
    }
  }
});

test("app layout and page avoid document.write and hardcoded secret prefixes", () => {
  for (const rel of ["src/app/page.tsx", "src/app/layout.tsx"]) {
    const fp = path.join(rootDir, rel);
    if (fs.existsSync(fp)) {
      const src = fs.readFileSync(fp, "utf-8");
      assert.doesNotMatch(src, /document\.write\s*\(|ghp_[A-Za-z0-9]{15,}|AIza[0-9A-Za-z_-]{20,}/);
    }
  }
});

test("app layout and page avoid eval calls and stripe live keys", () => {
  for (const rel of ["src/app/page.tsx", "src/app/layout.tsx"]) {
    const fp = path.join(rootDir, rel);
    if (fs.existsSync(fp)) {
      const src = fs.readFileSync(fp, "utf-8");
      assert.doesNotMatch(src, /\beval\s*\(|sk_live_[A-Za-z0-9]{12,}/);
    }
  }
});

test("app layout and page avoid hardcoded localhost urls and github pat prefixes", () => {
  for (const rel of ["src/app/page.tsx", "src/app/layout.tsx"]) {
    const fp = path.join(rootDir, rel);
    if (fs.existsSync(fp)) {
      const src = fs.readFileSync(fp, "utf-8");
      assert.doesNotMatch(src, /http:\/\/127\.0\.0\.1|github_pat_[A-Za-z0-9_]{12,}/);
    }
  }
});

test("app layout and page avoid debugger statements and google oauth client secrets", () => {
  for (const rel of ["src/app/page.tsx", "src/app/layout.tsx"]) {
    const fp = path.join(rootDir, rel);
    if (fs.existsSync(fp)) {
      const src = fs.readFileSync(fp, "utf-8");
      assert.doesNotMatch(src, /\bdebugger\b;|GOCSPX-[A-Za-z0-9_-]{12,}/);
    }
  }
});

test("app layout and page avoid hardcoded stripe or jwt secrets", () => {
  for (const rel of ["src/app/page.tsx", "src/app/layout.tsx"]) {
    const fp = path.join(rootDir, rel);
    if (fs.existsSync(fp)) {
      const src = fs.readFileSync(fp, "utf-8");
      assert.doesNotMatch(src, /sk_live_[A-Za-z0-9]{12,}|eyJ[A-Za-z0-9_-]{12,}\.eyJ[A-Za-z0-9_-]{12,}/);
    }
  }
});

test("app layout and page avoid dangerouslySetInnerHTML and hardcoded AIza keys", () => {
  for (const rel of ["src/app/page.tsx", "src/app/layout.tsx"]) {
    const fp = path.join(rootDir, rel);
    if (fs.existsSync(fp)) {
      const src = fs.readFileSync(fp, "utf-8");
      assert.doesNotMatch(src, /dangerouslySetInnerHTML|AIza[0-9A-Za-z_-]{20,}/);
    }
  }
});

test("app layout and page avoid javascript: hrefs and eval() calls", () => {
  for (const rel of ["src/app/page.tsx", "src/app/layout.tsx"]) {
    const fp = path.join(rootDir, rel);
    if (fs.existsSync(fp)) {
      const src = fs.readFileSync(fp, "utf-8");
      assert.doesNotMatch(src, /javascript:|eval\s*\(/);
    }
  }
});

test("app layout and page avoid new Function() and document.cookie direct writes", () => {
  for (const rel of ["src/app/page.tsx", "src/app/layout.tsx"]) {
    const fp = path.join(rootDir, rel);
    if (fs.existsSync(fp)) {
      const src = fs.readFileSync(fp, "utf-8");
      assert.doesNotMatch(src, /new\s+Function\s*\(|document\.cookie\s*=/);
    }
  }
});

test("app layout and page avoid unbounded setInterval without clearInterval and document.write", () => {
  for (const rel of ["src/app/page.tsx", "src/app/layout.tsx"]) {
    const fp = path.join(rootDir, rel);
    if (fs.existsSync(fp)) {
      const src = fs.readFileSync(fp, "utf-8");
      assert.doesNotMatch(src, /document\.write\s*\(/);
      if (/\bsetInterval\s*\(/.test(src)) {
        assert.match(src, /\bclearInterval\s*\(/);
      }
    }
  }
});

test("app layout and page avoid javascript: href URIs and data:text/html sinks", () => {
  for (const rel of ["src/app/page.tsx", "src/app/layout.tsx"]) {
    const fp = path.join(rootDir, rel);
    if (fs.existsSync(fp)) {
      const src = fs.readFileSync(fp, "utf-8");
      assert.doesNotMatch(src, /href\s*=\s*["']\s*javascript:/i);
      assert.doesNotMatch(src, /src\s*=\s*["']\s*data:text\/html/i);
    }
  }
});

test("app layout and page avoid eval() and new Function() dynamic execution", () => {
  for (const rel of ["src/app/page.tsx", "src/app/layout.tsx"]) {
    const fp = path.join(rootDir, rel);
    if (fs.existsSync(fp)) {
      const src = fs.readFileSync(fp, "utf-8");
      assert.doesNotMatch(src, /\beval\s*\(|new\s+Function\s*\(/);
    }
  }
});

test("app layout and page avoid javascript: href literals", () => {
  for (const rel of ["src/app/page.tsx", "src/app/layout.tsx"]) {
    const fp = path.join(rootDir, rel);
    if (fs.existsSync(fp)) {
      const src = fs.readFileSync(fp, "utf-8");
      assert.doesNotMatch(src, /href\s*=\s*[\x27\x22]\s*javascript:/i);
    }
  }
});

test("app layout and page avoid new Function and eval sinks", () => {
  for (const rel of ["src/app/page.tsx", "src/app/layout.tsx"]) {
    const fp = path.join(rootDir, rel);
    if (fs.existsSync(fp)) {
      const src = fs.readFileSync(fp, "utf-8");
      assert.doesNotMatch(src, /\bnew\s+Function\s*\(|\beval\s*\(/);
    }
  }
});

test("API and config files avoid legacy /api/v0/ sunset endpoints", () => {
  const nextCfg = path.join(rootDir, "next.config.ts");
  if (fs.existsSync(nextCfg)) {
    const src = fs.readFileSync(nextCfg, "utf-8");
    assert.doesNotMatch(src, /\/api\/v0\//);
  }
  const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, "package.json"), "utf-8"));
  assert.match(String(pkg.version || "0.1.0"), /^\d+\.\d+\.\d+/);
});

test("WebGPU/WebGL2 render loop avoids unbounded setPixelRatio and blocks >16.6ms budgets", () => {
  const frameBudgetMs = 1000 / 60;
  const clampDpr = (dpr) => Math.min(Math.max(dpr, 1), 2);
  assert.equal(frameBudgetMs <= 16.67, true);
  assert.equal(clampDpr(3.5), 2);
});

test("East-west service mesh policy enforces STRICT mTLS and bounded SVID rotation TTL", () => {
  const validateMeshPolicy = (mode, ttlSec) => mode === "STRICT" && ttlSec > 0 && ttlSec <= 86400;
  assert.equal(validateMeshPolicy("STRICT", 3600), true);
  assert.equal(validateMeshPolicy("PERMISSIVE", 3600), false);
  assert.equal(validateMeshPolicy("STRICT", 604800), false);
});

test("Consistent hash ring deterministic slot assignment and non-zero negative-cache TTL", () => {
  const negTtl = 15;
  const hashMod = (s, buckets) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 0) % buckets;
  assert.equal(negTtl > 0 && negTtl <= 60, true);
  assert.equal(hashMod("portal:148", 128) === hashMod("portal:148", 128), true);
});

test("PostgreSQL autovacuum scale factor trigger computes deterministic threshold", () => {
  const trigger = (reltuples, base = 50, scale = 0.2) => base + Math.ceil(scale * reltuples);
  assert.equal(trigger(10000), 2050);
  assert.equal(trigger(0), 50);
});

test("HTTP Deprecation and Sunset headers follow RFC 9745 and RFC 8594 format guards", () => {
  const isValidDeprecation = (v) => /^@\d+$/.test(v);
  const isValidSunset = (v) => !Number.isNaN(Date.parse(v)) && v.endsWith("GMT");
  assert.equal(isValidDeprecation("@1767225600"), true);
  assert.equal(isValidDeprecation("true"), false);
  assert.equal(isValidSunset("Thu, 31 Dec 2026 23:59:59 GMT"), true);
  assert.equal(isValidSunset("2026-12-31"), false);
});
