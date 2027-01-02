import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  classifyChangedFiles,
  evaluateScope,
  formatGithubOutputs,
  isPortalDeployPath,
  sanitizeOutputValue,
} from "../.github/scripts/classify-portal-deploy-scope.mjs";

const rootDir = process.cwd();

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

test("deploy.yml enforces PR/push triggers, minimal permissions, separated concurrency, timeout, and shallow credential-free checkout", () => {
  const wf = fs.readFileSync(path.join(rootDir, ".github", "workflows", "deploy.yml"), "utf-8");

  assert.match(wf, /^\s*push:\s*$/m, "deploy.yml must keep push trigger");
  assert.match(wf, /^\s*pull_request:\s*$/m, "deploy.yml must verify pull requests before merge");
  assert.match(wf, /^\s*workflow_dispatch:\s*$/m, "deploy.yml must keep workflow_dispatch trigger");
  assert.doesNotMatch(wf, /^\s*paths-ignore:/m, "deploy.yml must not use paths-ignore that bypasses lint/test gates");

  assert.match(wf, /^permissions:\s*\n\s+contents:\s*read\s*$/m, "deploy.yml must keep minimal contents: read permission");
  assert.doesNotMatch(wf, /^\s*pages:\s*write\s*$/m, "deploy.yml must not request unused pages: write");
  assert.doesNotMatch(wf, /^\s*id-token:\s*write\s*$/m, "deploy.yml must not request unused id-token: write");

  assert.match(wf, /cloudflare-portal-pr-\{0\}/, "deploy.yml must isolate PR concurrency group from production deploy");
  assert.match(wf, /'cloudflare-portal'/, "deploy.yml must preserve production concurrency group");
  assert.match(
    wf,
    /cancel-in-progress:\s*\$\{\{\s*github\.event_name == 'pull_request'\s*\}\}/,
    "deploy.yml must cancel superseded PR runs while preserving production deploys"
  );

  assert.match(wf, /timeout-minutes:\s*\d+/, "deploy.yml must set timeout-minutes");
  assert.match(wf, /fetch-depth:\s*2/, "deploy.yml must use shallow fetch-depth: 2 for scope classification");
  assert.match(wf, /persist-credentials:\s*false/, "deploy.yml must disable persisted git credentials");

  const feedbackWf = fs.readFileSync(
    path.join(rootDir, ".github", "workflows", "feedback-google-chat.yml"),
    "utf-8"
  );
  assert.match(feedbackWf, /timeout-minutes:\s*\d+/, "feedback-google-chat.yml must set timeout-minutes");
});

test("deploy.yml keeps unconditional lint/typecheck/test/gate and strictly gates build and non-PR Cloudflare deploy", () => {
  const wf = fs.readFileSync(path.join(rootDir, ".github", "workflows", "deploy.yml"), "utf-8");

  assert.match(wf, /node \.github\/scripts\/classify-portal-deploy-scope\.mjs/);
  assert.match(
    wf,
    /Build static export for Cloudflare Workers Portal\n\s+if:\s*steps\.scope\.outputs\.should_build_deploy == 'true'/
  );
  assert.match(
    wf,
    /Check Cloudflare deploy credentials\n\s+id:\s*cf-check\n\s+if:\s*github\.event_name != 'pull_request' && steps\.scope\.outputs\.should_build_deploy == 'true'/
  );
  assert.match(
    wf,
    /Deploy Portal to Cloudflare Workers\n\s+if:\s*github\.event_name != 'pull_request' && steps\.scope\.outputs\.should_build_deploy == 'true' && steps\.cf-check\.outputs\.enabled == 'true'/
  );

  for (const stepName of [
    "Lint (ESLint)",
    "TypeScript Typecheck",
    "Automated Quality Tests",
    "Deployment Quality Gate (Verify Feature Status)",
  ]) {
    const blockMatch = wf.match(
      new RegExp(`- name: ${escapeRegex(stepName)}[\\s\\S]*?(?=\\n\\s+- name:|$)`)
    );
    assert.ok(blockMatch, `Missing step ${stepName}`);
    assert.doesNotMatch(blockMatch[0], /^\s+if:/m, `${stepName} must remain unconditional`);
  }
});

test("wrangler.portal.jsonc entrypoint and core build configs are covered by portal deploy scope classifier", () => {
  const wranglerConfig = JSON.parse(
    fs.readFileSync(path.join(rootDir, "wrangler.portal.jsonc"), "utf-8")
  );
  assert.equal(
    isPortalDeployPath(wranglerConfig.main),
    true,
    `wrangler.portal.jsonc main (${wranglerConfig.main}) must trigger portal build/deploy`
  );

  const requiredConfigs = [
    "src/app/page.tsx",
    "src/data/shikaku-info.ts",
    "public/data/ai-news-live.json",
    "portal-worker/index.mjs",
    "next.config.ts",
    "postcss.config.mjs",
    "tsconfig.json",
    "package.json",
    "package-lock.json",
    "mcp/package.json",
    "wrangler.portal.jsonc",
    ".github/workflows/deploy.yml",
    ".github/scripts/classify-portal-deploy-scope.mjs",
  ];
  for (const filePath of requiredConfigs) {
    assert.equal(isPortalDeployPath(filePath), true, `${filePath} must be classified as portal deploy input`);
  }
});

test("non-portal-only changes skip redundant Next.js build and Cloudflare deploy while keeping quality gates", () => {
  const nonPortalSamples = [
    ["tests/deployment-gate-and-security-contract.test.mjs"],
    ["tests/shikaku-info.test.mjs", "tests/ios-info.test.mjs"],
    ["gas/ai-study-agenda/Code.gs"],
    ["scripts/sync-gcp-usage.mjs", "tests/sync-gcp-usage.test.mjs"],
    [".github/workflows/sync-ai-news.yml", ".github/workflows/feedback-google-chat.yml"],
    ["AGENTS.md", "README.md", "docs/README.md"],
  ];

  for (const files of nonPortalSamples) {
    const result = classifyChangedFiles(files);
    assert.equal(
      result.shouldBuildDeploy,
      false,
      `Expected skip for non-portal files [${files.join(", ")}], got ${JSON.stringify(result)}`
    );
    assert.deepEqual(result.matchedFiles, []);
  }
});

test("mixed changes containing at least one portal input trigger build and deploy", () => {
  const result = classifyChangedFiles([
    "tests/ios-info.test.mjs",
    "README.md",
    "src/data/ios-info.ts",
  ]);
  assert.equal(result.shouldBuildDeploy, true);
  assert.deepEqual(result.matchedFiles, ["src/data/ios-info.ts"]);
});

test("scope classifier fails closed on workflow_dispatch, empty diffs, unsupported events, and git errors", () => {
  assert.equal(evaluateScope({ eventName: "workflow_dispatch" }).shouldBuildDeploy, true);
  assert.equal(evaluateScope({ eventName: "schedule" }).shouldBuildDeploy, true);
  assert.equal(classifyChangedFiles([]).shouldBuildDeploy, true);
  assert.equal(
    evaluateScope({
      eventName: "push",
      beforeSha: "0000000000000000000000000000000000000000",
      afterSha: "abcdef1234567890",
      listFiles: () => null,
    }).shouldBuildDeploy,
    true
  );
  assert.equal(
    evaluateScope({
      eventName: "pull_request",
      listFiles: () => {
        throw new Error("git diff failed");
      },
    }).shouldBuildDeploy,
    true
  );
});

test("GITHUB_OUTPUT formatting sanitizes newlines to prevent output injection", () => {
  assert.equal(sanitizeOutputValue("ok\ninjected=true\r\nnext"), "ok injected=true next");
  const output = formatGithubOutputs({
    shouldBuildDeploy: false,
    reason: "non_portal\nshould_build_deploy=true",
    matchedFiles: [],
  });
  const lines = output.trim().split("\n");
  assert.equal(lines.length, 3);
  assert.equal(lines[0], "should_build_deploy=false");
  assert.equal(lines[1], "reason=non_portal should_build_deploy=true");
  assert.equal(lines[2], "matched_count=0");
});
