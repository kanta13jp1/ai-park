import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const PORTAL_DEPLOY_PREFIXES = [
  "src/",
  "public/",
  "portal-worker/",
];

export const PORTAL_DEPLOY_EXACT_FILES = new Set([
  "next.config.ts",
  "postcss.config.mjs",
  "tsconfig.json",
  "package.json",
  "package-lock.json",
  "mcp/package.json",
  "wrangler.portal.jsonc",
  ".github/workflows/deploy.yml",
  ".github/scripts/classify-portal-deploy-scope.mjs",
]);

export function normalizeRepoPath(rawPath) {
  return String(rawPath || "")
    .trim()
    .replace(/\\/g, "/")
    .replace(/^\.\//, "");
}

export function isPortalDeployPath(rawPath) {
  const normalized = normalizeRepoPath(rawPath);
  if (!normalized) {
    return false;
  }
  if (PORTAL_DEPLOY_EXACT_FILES.has(normalized)) {
    return true;
  }
  return PORTAL_DEPLOY_PREFIXES.some((prefix) => normalized.startsWith(prefix));
}

export function sanitizeOutputValue(value) {
  return String(value ?? "").replace(/[\r\n]+/g, " ").trim();
}

export function classifyChangedFiles(files) {
  if (!Array.isArray(files) || files.length === 0) {
    return {
      shouldBuildDeploy: true,
      reason: "empty_diff_fail_closed",
      matchedFiles: [],
    };
  }
  const normalized = files.map(normalizeRepoPath).filter(Boolean);
  if (normalized.length === 0) {
    return {
      shouldBuildDeploy: true,
      reason: "empty_normalized_diff_fail_closed",
      matchedFiles: [],
    };
  }
  const matchedFiles = normalized.filter(isPortalDeployPath);
  if (matchedFiles.length > 0) {
    return {
      shouldBuildDeploy: true,
      reason: `portal_inputs_changed:${matchedFiles.length}`,
      matchedFiles,
    };
  }
  return {
    shouldBuildDeploy: false,
    reason: `non_portal_changes_only:${normalized.length}`,
    matchedFiles: [],
  };
}

function isZeroSha(sha) {
  return !sha || /^0+$/.test(String(sha).trim());
}

export function listChangedFilesFromGit({ eventName, beforeSha, afterSha, cwd = process.cwd() }) {
  const runGit = (args) =>
    execFileSync("git", args, {
      cwd,
      encoding: "utf-8",
      stdio: ["ignore", "pipe", "pipe"],
    });

  if (eventName === "pull_request") {
    const out = runGit(["-c", "core.quotepath=false", "diff", "--name-only", "HEAD^1..HEAD"]);
    return out.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  }

  if (eventName === "push") {
    if (isZeroSha(beforeSha) || isZeroSha(afterSha)) {
      return null;
    }
    runGit(["cat-file", "-e", `${beforeSha}^{commit}`]);
    runGit(["cat-file", "-e", `${afterSha}^{commit}`]);
    const out = runGit(["-c", "core.quotepath=false", "diff", "--name-only", `${beforeSha}..${afterSha}`]);
    return out.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  }

  return null;
}

export function evaluateScope({
  eventName,
  beforeSha = "",
  afterSha = "",
  cwd = process.cwd(),
  listFiles = listChangedFilesFromGit,
}) {
  if (eventName === "workflow_dispatch") {
    return {
      shouldBuildDeploy: true,
      reason: "workflow_dispatch_forced",
      matchedFiles: [],
    };
  }
  if (eventName !== "pull_request" && eventName !== "push") {
    return {
      shouldBuildDeploy: true,
      reason: `unsupported_event_fail_closed:${sanitizeOutputValue(eventName || "unknown")}`,
      matchedFiles: [],
    };
  }

  let files;
  try {
    files = listFiles({ eventName, beforeSha, afterSha, cwd });
  } catch {
    return {
      shouldBuildDeploy: true,
      reason: `${eventName}_diff_unavailable_fail_closed`,
      matchedFiles: [],
    };
  }

  if (!Array.isArray(files) || files.length === 0) {
    return {
      shouldBuildDeploy: true,
      reason: `${eventName}_diff_empty_fail_closed`,
      matchedFiles: [],
    };
  }

  return classifyChangedFiles(files);
}

export function formatGithubOutputs(result) {
  const should = result.shouldBuildDeploy ? "true" : "false";
  const reason = sanitizeOutputValue(result.reason);
  const matchedCount = Array.isArray(result.matchedFiles) ? result.matchedFiles.length : 0;
  return [
    `should_build_deploy=${should}`,
    `reason=${reason}`,
    `matched_count=${matchedCount}`,
  ].join("\n") + "\n";
}

const isMainModule =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMainModule) {
  const result = evaluateScope({
    eventName: process.env.EVENT_NAME || "",
    beforeSha: process.env.BEFORE_SHA || "",
    afterSha: process.env.AFTER_SHA || "",
  });

  const payload = formatGithubOutputs(result);
  if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, payload, "utf-8");
  }
  console.log(
    `[portal-scope] should_build_deploy=${result.shouldBuildDeploy} reason=${sanitizeOutputValue(result.reason)} matched_count=${result.matchedFiles.length}`
  );
}
