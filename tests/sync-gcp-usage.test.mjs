import assert from "node:assert/strict";
import test from "node:test";
import {
  applyBigQueryBillingDelta,
  applySyncFailure,
  buildDailyHistoryFromMonitoring,
  buildInternalPayload,
  extractModelName,
  maskEmail,
  mergeLoggingEntries,
  resolveAuthSource,
  resolveDisplayName,
  sanitizeForPublish,
} from "../scripts/sync-gcp-usage.mjs";

test("maskEmail preserves distinct prefixes and avoids collisions for same initial", () => {
  const m1 = maskEmail("a-user@example.com");
  const m2 = maskEmail("admin-user@example.com");
  const m3 = maskEmail("b-member@example.com");

  assert.equal(m1, "a-***@example.com");
  assert.equal(m2, "ad***@example.com");
  assert.equal(m3, "b-***@example.com");
  assert.notEqual(m1, m2);
});

test("mergeLoggingEntries adds newly observed corporate users and updates summary", () => {
  const initialUsers = [
    {
      id: "U-01",
      name: "利用者A",
      email: "a-***@example.com",
      department: "社内",
      role: "Agent Platform ユーザー",
      requestCount: 10,
      totalTokens: 45000,
      costUsd: 0.24,
      costJpy: 36,
      lastActive: "2026/10/03 11:45",
      status: "active",
      primaryModel: "Vertex AI",
    },
  ];

  const entries = [
    {
      timestamp: "2026-11-27T08:05:00Z",
      protoPayload: { authenticationInfo: { principalEmail: "b-member@example.com" } },
    },
    {
      timestamp: "2026-11-27T08:10:00Z",
      protoPayload: { authenticationInfo: { principalEmail: "b-member@example.com" } },
    },
  ];

  const merged = mergeLoggingEntries(initialUsers, entries);
  assert.equal(merged.users.length, 2);
  assert.equal(merged.users[1].email, "b-***@example.com");
  assert.equal(merged.users[1].requestCount, 2);
  assert.equal(merged.summary.totalUsers, 2);
  assert.equal(merged.summary.activeUsers, 2);
  assert.equal(merged.summary.totalRequests, 12);
});

test("applySyncFailure preserves verified syncedAt and records audit check error", () => {
  const sample = {
    syncedAt: "2026-11-27 21:38",
    syncMode: "snapshot_verified",
    syncDetails: { authVerified: true },
  };
  applySyncFailure(sample, "2026-11-28 09:00", "invalid_rapt", false);

  assert.equal(sample.syncedAt, "2026-11-27 21:38");
  assert.equal(sample.syncMode, "snapshot_verified");
  assert.equal(sample.syncDetails.authVerified, false);
  assert.equal(sample.syncDetails.lastAuditCheck, "2026-11-28 09:00");
  assert.equal(sample.syncDetails.lastSyncError, "invalid_rapt");
});

test("sanitizeForPublish masks project IDs, billing IDs, and emails", () => {
  const payload = sanitizeForPublish({
    gcpInfo: {
      projectId: "real-project-123",
      billingAccountId: "012EB1-REAL-ID",
      orgId: "999999999999",
      bigQueryExportDataset: "real-project-123:gcp_billing_export",
    },
    users: [{ name: "Real Name", email: "b-member@example.com" }],
  });

  assert.equal(payload.gcpInfo.projectId, "antigravity-pj-xxxxxx");
  assert.equal(payload.gcpInfo.billingAccountId, "012EB1-xxxxxx-xxxxxx");
  assert.equal(payload.gcpInfo.orgId, "xxxxxxxxxxxx");
  assert.equal(payload.gcpInfo.bigQueryExportDataset, "antigravity-pj-xxxxxx:gcp_billing_export");
  assert.equal(payload.users[0].name, "利用者A");
  assert.equal(payload.users[0].email, "b-***@example.com");
});

test("resolveAuthSource prefers trimmed GCP_ACCESS_TOKEN over GCP_SA_KEY", () => {
  const auth = resolveAuthSource({
    GCP_ACCESS_TOKEN: "  ya29.wif-short-lived-token  ",
    GCP_SA_KEY: JSON.stringify({
      type: "authorized_user",
      refresh_token: "1//legacy-token",
    }),
  });

  assert.deepEqual(auth, {
    mode: "access_token",
    accessToken: "ya29.wif-short-lived-token",
    identity: "wif_access_token",
  });
});

test("resolveAuthSource ignores blank GCP_ACCESS_TOKEN and falls back cleanly", () => {
  const auth = resolveAuthSource({
    GCP_ACCESS_TOKEN: "   ",
    GCP_SA_KEY: JSON.stringify({
      type: "authorized_user",
      account: "user@example.com",
      refresh_token: "1//fallback-token",
    }),
  });

  assert.equal(auth?.mode, "credentials");
  assert.equal(auth?.identity, "user@example.com");
});

test("mergeLoggingEntries ignores serviceusage admin logs and preserves verified baseline metrics", () => {
  const initialUsers = [
    {
      id: "U-01",
      name: "利用者A",
      email: "a-***@example.com",
      department: "社内",
      role: "Agent Platform ユーザー",
      requestCount: 1620,
      totalTokens: 35000000,
      costUsd: 35.2,
      costJpy: 5280,
      lastActive: "2026/10/03 11:45",
      status: "active",
      primaryModel: "Vertex AI",
    },
  ];

  const entries = [
    {
      timestamp: "2026-12-10T09:04:01Z",
      protoPayload: {
        serviceName: "serviceusage.googleapis.com",
        authenticationInfo: { principalEmail: "a-user@example.com" },
      },
    },
    {
      timestamp: "2026-12-10T09:30:00Z",
      protoPayload: {
        serviceName: "aiplatform.googleapis.com",
        authenticationInfo: { principalEmail: "a-user@example.com" },
      },
    },
  ];

  const merged = mergeLoggingEntries(initialUsers, entries);
  assert.equal(merged.users[0].requestCount, 1620);
  assert.equal(merged.users[0].totalTokens, 35000000);
  assert.equal(merged.users[0].costUsd, 35.2);
  assert.equal(merged.users[0].costJpy, 5280);
  assert.equal(merged.users[0].lastActive, "2026/12/10 18:30");
  assert.equal(merged.summary.totalTokens, 35000000);
});

test("applyBigQueryBillingDelta deducts incremental credits idempotently from baseline", () => {
  const gcpInfo = {
    totalCreditJpy: 47813,
    remainingCreditJpy: 19745.72,
    totalSpentJpy: 28067.28,
    grossCostJpy: 56100,
    baselineDate: "2026-12-10",
    baselineRemainingCreditJpy: 19745.72,
    baselineTotalSpentJpy: 28067.28,
    baselineGrossCostJpy: 56100,
  };

  applyBigQueryBillingDelta(gcpInfo, 1500, 1200);
  assert.equal(gcpInfo.remainingCreditJpy, 18545.72);
  assert.equal(gcpInfo.totalSpentJpy, 29267.28);
  assert.equal(gcpInfo.grossCostJpy, 57600);
  assert.equal(gcpInfo.bigQueryIncrementalCostJpy, 1500);
  assert.equal(gcpInfo.bigQueryIncrementalCreditsJpy, 1200);
  assert.equal(gcpInfo.bigQueryConnected, true);

  // Re-running with the same BigQuery cumulative delta must remain idempotent
  applyBigQueryBillingDelta(gcpInfo, 1500, 1200);
  assert.equal(gcpInfo.remainingCreditJpy, 18545.72);
  assert.equal(gcpInfo.totalSpentJpy, 29267.28);
  assert.equal(gcpInfo.grossCostJpy, 57600);
});

test("sanitizeForPublish resolves known internal surnames while keeping emails masked and unknown users anonymous", () => {
  const payload = sanitizeForPublish({
    gcpInfo: {},
    users: [
      { name: "old", email: "k-***@ml-mightylink.com" },
      { name: "old", email: "ko***@ml-mightylink.com" },
      { name: "old", email: "h-***@ml-mightylink.com" },
      { name: "old", email: "other@example.com" },
    ],
  });

  assert.equal(payload.users[0].name, "梅澤");
  assert.equal(payload.users[0].email, "k-***@ml-mightylink.com");
  assert.equal(payload.users[1].name, "小林");
  assert.equal(payload.users[1].email, "ko***@ml-mightylink.com");
  assert.equal(payload.users[2].name, "但木");
  assert.equal(payload.users[2].email, "h-***@ml-mightylink.com");
  assert.equal(payload.users[3].name, "利用者D");
  assert.equal(payload.users[3].email, "ot***@example.com");
  assert.equal(resolveDisplayName("k-***@ml-mightylink.com", 9), "梅澤");
});

test("buildInternalPayload restores full names and real emails without mutating sanitized publish payload", () => {
  const sanitized = {
    gcpInfo: { projectId: "antigravity-pj-xxxxxx" },
    users: [
      { id: "U-01", name: "利用者A", email: "al***@example.com" },
      { id: "U-02", name: "利用者B", email: "bo***@example.com" },
    ],
  };

  const internal = buildInternalPayload(
    sanitized,
    { "al***": { name: "Alice Example", email: "alice.full@example.com" } },
    { "bo***@example.com": "bob.full@example.com" },
  );

  assert.equal(internal.privacyMode, "internal_unmasked");
  assert.equal(internal.users[0].name, "Alice Example");
  assert.equal(internal.users[0].email, "alice.full@example.com");
  assert.equal(internal.users[1].name, "利用者B");
  assert.equal(internal.users[1].email, "bob.full@example.com");
  assert.equal(sanitized.privacyMode, undefined);
  assert.equal(sanitized.users[0].email, "al***@example.com");
});

test("mergeLoggingEntries deduplicates operation.id pairs, skips failed RPCs, and extracts model name", () => {
  const initialUsers = [
    {
      id: "U-03",
      name: "利用者C",
      email: "c-***@example.com",
      requestCount: 0,
      totalTokens: 0,
      costUsd: 0,
      costJpy: 0,
      lastActive: "2026/11/27（未連携）",
      status: "active",
      primaryModel: "Antigravity（Workspace枠）",
    },
  ];

  const entries = [
    {
      timestamp: "2026-12-10T11:41:19Z",
      protoPayload: {
        serviceName: "aiplatform.googleapis.com",
        status: { code: 8 },
        resourceName: "projects/sample/locations/global/publishers/anthropic/models/claude-opus-5-5@default",
        authenticationInfo: { principalEmail: "c-member@example.com" },
      },
    },
    {
      timestamp: "2026-12-10T11:39:17Z",
      operation: { id: "op-123", last: true },
      protoPayload: {
        serviceName: "aiplatform.googleapis.com",
        resourceName: "projects/sample/locations/global/publishers/google/models/gemini-3.8-flash",
        authenticationInfo: { principalEmail: "c-member@example.com" },
      },
    },
    {
      timestamp: "2026-12-10T11:39:16Z",
      operation: { id: "op-123", first: true },
      protoPayload: {
        serviceName: "aiplatform.googleapis.com",
        resourceName: "projects/sample/locations/global/publishers/google/models/gemini-3.8-flash",
        authenticationInfo: { principalEmail: "c-member@example.com" },
      },
    },
  ];

  const merged = mergeLoggingEntries(initialUsers, entries);
  assert.equal(merged.users[0].requestCount, 1);
  assert.equal(merged.users[0].primaryModel, "gemini-3.8-flash");
  assert.equal(merged.users[0].lastActive, "2026/12/10 20:39");
  assert.equal(extractModelName(entries[1].protoPayload.resourceName), "gemini-3.8-flash");
});

test("buildDailyHistoryFromMonitoring maps JST points accurately without off-by-one shift", () => {
  const nowMs = Date.parse("2026-12-10T14:48:16Z"); // 2026-12-10 23:48 JST
  const history = buildDailyHistoryFromMonitoring(
    [
      {
        points: [
          {
            interval: { startTime: "2026-12-09T14:48:16Z", endTime: "2026-12-10T14:48:16Z" },
            value: { int64Value: "403" },
          },
          {
            interval: { startTime: "2026-12-08T14:48:16Z", endTime: "2026-12-09T14:48:16Z" },
            value: { int64Value: "205" },
          },
        ],
      },
    ],
    nowMs,
    14,
  );

  assert.equal(history?.length, 14);
  assert.equal(history?.at(-1)?.date, "12/10");
  assert.equal(history?.at(-1)?.requests, 403);
  assert.equal(history?.at(-2)?.date, "12/09");
  assert.equal(history?.at(-2)?.requests, 205);
});
