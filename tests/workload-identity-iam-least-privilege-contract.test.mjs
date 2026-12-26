import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const rootDir = process.cwd();

test("workflows avoid hardcoded long-lived cloud access keys or private key blocks", () => {
  const wfDir = path.join(rootDir, ".github", "workflows");
  if (!fs.existsSync(wfDir)) return;
  for (const name of fs.readdirSync(wfDir)) {
    if (!/\.ya?ml$/i.test(name)) continue;
    const text = fs.readFileSync(path.join(wfDir, name), "utf-8");
    assert.doesNotMatch(text, /AKIA[0-9A-Z]{16}/, `Unexpected AWS access key in ${name}`);
    assert.doesNotMatch(text, /ASIA[0-9A-Z]{16}/, `Unexpected AWS temp key literal in ${name}`);
    assert.doesNotMatch(text, /BEGIN (?:RSA |EC )?PRIVATE KEY/, `Unexpected private key in ${name}`);
  }
});

test("OIDC workload identity subject filter rejects overly broad wildcards", () => {
  const isStrictSubject = (sub) =>
    /^repo:[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+:(?:ref:refs\/heads\/[^*\s]+|environment:[^*\s]+)$/.test(sub);
  assert.equal(isStrictSubject("repo:kanta13jp1/ai-park:ref:refs/heads/main"), true);
  assert.equal(isStrictSubject("repo:kanta13jp1/ai-park:environment:production"), true);
  assert.equal(isStrictSubject("repo:kanta13jp1/*"), false);
  assert.equal(isStrictSubject("repo:kanta13jp1/ai-park:*"), false);
});

test("IAM permissions boundary intersects effective actions with least-privilege cap", () => {
  const effectiveActions = (identityActions, boundaryActions) => {
    const cap = new Set(boundaryActions);
    return identityActions.filter((action) => cap.has(action));
  };
  assert.deepEqual(
    effectiveActions(["s3:GetObject", "iam:PassRole", "iam:CreateUser"], ["s3:GetObject"]),
    ["s3:GetObject"],
  );
});

test("OIDC audience allowlist requires strict HTTPS origin without wildcards or whitespace", () => {
  const isStrictAudience = (aud) => {
    if (typeof aud !== "string" || aud !== aud.trim() || !aud) return false;
    if (aud.includes("*")) return false;
    try {
      const parsed = new URL(aud);
      return parsed.protocol === "https:" && parsed.hostname.length > 0;
    } catch {
      return false;
    }
  };
  assert.equal(isStrictAudience("https://sts.googleapis.com/projects/123"), true);
  assert.equal(isStrictAudience("http://sts.googleapis.com/projects/123"), false);
  assert.equal(isStrictAudience("https://example.com/*"), false);
  assert.equal(isStrictAudience(" https://sts.googleapis.com/"), false);
  assert.equal(isStrictAudience(""), false);
});
