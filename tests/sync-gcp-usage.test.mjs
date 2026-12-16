import assert from "node:assert/strict";
import test from "node:test";
import {
  applyBigQueryBillingDelta,
  applySyncFailure,
  buildDailyHistoryFromMonitoring,
  buildInternalPayload,
  extractModelName,
  fetchAllLoggingEntries,
  fetchMonitoringTimeSeries,
  maskEmail,
  mergeLoggingEntries,
  queryBigQueryBillingExport,
  redactBqIdentifiers,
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
  assert.equal(history?.at(-1)?.source, "cloud_monitoring");
  assert.equal(history?.at(-1)?.isEstimatedCost, true);
});

test("mergeLoggingEntries deduplicates insertId, populates token estimates, and keeps latest completion timestamp", () => {
  const initialUsers = [
    {
      id: "U-03",
      name: "但木",
      email: "h-***@ml-mightylink.com",
      requestCount: 0,
      inputTokens: 0,
      outputTokens: 0,
      totalTokens: 0,
      costUsd: 0,
      costJpy: 0,
      lastActive: "2026/11/27（Workspace枠利用・監査ログ未連携）",
      status: "active",
      primaryModel: "Antigravity（Workspace枠）",
    },
  ];

  const entries = [
    {
      timestamp: "2026-12-10T11:38:00Z",
      operation: { id: "stream-1", first: true },
      protoPayload: {
        serviceName: "aiplatform.googleapis.com",
        resourceName: "projects/p/locations/global/publishers/google/models/gemini-3.8-flash",
        authenticationInfo: { principalEmail: "h-tadaki@ml-mightylink.com" },
      },
    },
    {
      timestamp: "2026-12-10T11:41:00Z",
      operation: { id: "stream-1", last: true },
      protoPayload: {
        serviceName: "aiplatform.googleapis.com",
        resourceName: "projects/p/locations/global/publishers/google/models/gemini-3.8-flash",
        authenticationInfo: { principalEmail: "h-tadaki@ml-mightylink.com" },
      },
    },
    {
      timestamp: "2026-12-10T11:40:00Z",
      insertId: "ins-raw-1",
      protoPayload: {
        serviceName: "aiplatform.googleapis.com",
        resourceName: "projects/p/locations/global/publishers/anthropic/models/claude-opus-5-5@default",
        authenticationInfo: { principalEmail: "h-tadaki@ml-mightylink.com" },
      },
    },
    {
      timestamp: "2026-12-10T11:40:00Z",
      insertId: "ins-raw-1",
      protoPayload: {
        serviceName: "aiplatform.googleapis.com",
        resourceName: "projects/p/locations/global/publishers/anthropic/models/claude-opus-5-5@default",
        authenticationInfo: { principalEmail: "h-tadaki@ml-mightylink.com" },
      },
    },
  ];

  const merged = mergeLoggingEntries(initialUsers, entries);
  const u3 = merged.users[0];
  assert.equal(u3.requestCount, 2);
  assert.equal(u3.auditLogRequestCount, 2);
  assert.equal(u3.inputTokens, 7600);
  assert.equal(u3.outputTokens, 1400);
  assert.equal(u3.totalTokens, 9000);
  assert.equal(u3.metricsSource, "audit_log");
  assert.equal(u3.isEstimatedCost, true);
  assert.equal(u3.lastActive, "2026/12/10 20:41");
  assert.equal(extractModelName(entries[2].protoPayload.resourceName), "claude-opus-5-5");
});

test("fetchAllLoggingEntries follows nextPageToken and respects maxPages", async () => {
  const seenTokens = [];
  const mockFetch = async (_url, init) => {
    const body = JSON.parse(init.body);
    seenTokens.push(body.pageToken || null);
    if (!body.pageToken) {
      return {
        ok: true,
        status: 200,
        json: async () => ({ entries: [{ id: 1 }], nextPageToken: "p2" }),
      };
    }
    if (body.pageToken === "p2") {
      return {
        ok: true,
        status: 200,
        json: async () => ({ entries: [{ id: 2 }], nextPageToken: "p3" }),
      };
    }
    return {
      ok: true,
      status: 200,
      json: async () => ({ entries: [{ id: 3 }] }),
    };
  };

  const full = await fetchAllLoggingEntries("tok", "proj", "filter", { fetchImpl: mockFetch, maxPages: 5 });
  assert.equal(full.ok, true);
  assert.equal(full.pagesFetched, 3);
  assert.equal(full.truncated, false);
  assert.equal(full.entries.length, 3);
  assert.deepEqual(seenTokens, [null, "p2", "p3"]);

  const capped = await fetchAllLoggingEntries("tok", "proj", "filter", { fetchImpl: mockFetch, maxPages: 2 });
  assert.equal(capped.ok, true);
  assert.equal(capped.pagesFetched, 2);
  assert.equal(capped.truncated, true);
  assert.equal(capped.entries.length, 2);
});

test("buildDailyHistoryFromMonitoring buckets hourly points across JST midnight over 30 days", () => {
  const nowMs = Date.parse("2026-12-10T14:55:00Z"); // 2026-12-10 23:55 JST
  const history = buildDailyHistoryFromMonitoring(
    [
      {
        points: [
          {
            interval: { startTime: "2026-12-09T14:00:00Z", endTime: "2026-12-09T15:00:00Z" }, // 23:00-00:00 JST Dec 09
            value: { int64Value: "205" },
          },
          {
            interval: { startTime: "2026-12-09T15:00:00Z", endTime: "2026-12-09T16:00:00Z" }, // 00:00-01:00 JST Dec 10
            value: { int64Value: "400" },
          },
          {
            interval: { startTime: "2026-12-10T11:00:00Z", endTime: "2026-12-10T12:00:00Z" }, // 20:00-21:00 JST Dec 10
            value: { int64Value: "3" },
          },
        ],
      },
    ],
    nowMs,
    30,
  );

  assert.equal(history?.length, 30);
  assert.equal(history?.at(-2)?.date, "12/09");
  assert.equal(history?.at(-2)?.isoDate, "2026-12-09");
  assert.equal(history?.at(-2)?.requests, 205);
  assert.equal(history?.at(-1)?.date, "12/10");
  assert.equal(history?.at(-1)?.isoDate, "2026-12-10");
  assert.equal(history?.at(-1)?.requests, 403);
});

test("fetchMonitoringTimeSeries paginates and handles HTTP failures safely", async () => {
  const okFetch = async (url) => {
    const parsed = new URL(url);
    const token = parsed.searchParams.get("pageToken");
    if (!token) {
      return { ok: true, status: 200, json: async () => ({ timeSeries: [{ id: "ts1" }], nextPageToken: "next" }) };
    }
    return { ok: true, status: 200, json: async () => ({ timeSeries: [{ id: "ts2" }] }) };
  };

  const okRes = await fetchMonitoringTimeSeries("tok", "proj", Date.parse("2026-12-10T14:55:00Z"), {
    fetchImpl: okFetch,
    days: 30,
  });
  assert.equal(okRes.ok, true);
  assert.equal(okRes.pagesFetched, 2);
  assert.equal(okRes.timeSeries.length, 2);

  const errFetch = async () => ({ ok: false, status: 403, text: async () => "Permission denied" });
  const errRes = await fetchMonitoringTimeSeries("tok", "proj", Date.parse("2026-12-10T14:55:00Z"), {
    fetchImpl: errFetch,
  });
  assert.equal(errRes.ok, false);
  assert.equal(errRes.status, 403);
});

test("queryBigQueryBillingExport detects dataset location, discovers exact table without wildcard, and uses _PARTITIONTIME", async () => {
  const calls = [];
  const mockFetch = async (url, init = {}) => {
    calls.push({ url, init });
    if (url.endsWith("/datasets/gcp_billing_export")) {
      return { ok: true, status: 200, json: async () => ({ location: "asia-northeast1" }) };
    }
    if (url.includes("/datasets/gcp_billing_export/tables")) {
      return {
        ok: true,
        status: 200,
        json: async () => ({
          tables: [
            {
              tableReference: { tableId: "gcp_billing_export_v1_012EB1_111111_222222" },
              timePartitioning: { type: "DAY" },
            },
          ],
        }),
      };
    }
    if (url.endsWith("/queries")) {
      return {
        ok: true,
        status: 200,
        json: async () => ({
          rows: [{ f: [{ v: "1200.5" }, { v: "-1200.5" }, { v: "JPY" }] }],
        }),
      };
    }
    throw new Error(`Unexpected URL: ${url}`);
  };

  const res = await queryBigQueryBillingExport(
    "tok",
    "real-proj-123",
    "012EB1-111111-222222",
    "2026-12-10",
    { fetchImpl: mockFetch },
  );

  assert.equal(res.ok, true);
  assert.equal(res.hasRows, true);
  assert.equal(res.location, "asia-northeast1");
  assert.equal(res.tableId, "gcp_billing_export_v1_012EB1_111111_222222");
  assert.equal(res.bqCost, 1200.5);
  assert.equal(res.bqCredits, 1200.5);
  assert.equal(res.currency, "JPY");

  const queryPayload = JSON.parse(calls[2].init.body);
  assert.equal(queryPayload.location, "asia-northeast1");
  assert.equal(queryPayload.useLegacySql, false);
  assert.doesNotMatch(queryPayload.query, /gcp_billing_export_v1_\*/);
  assert.match(queryPayload.query, /`real-proj-123\.gcp_billing_export\.gcp_billing_export_v1_012EB1_111111_222222`/);
  assert.match(queryPayload.query, /WHERE _PARTITIONTIME >= TIMESTAMP\('2026-12-10T00:00:00Z'\)/);
});

test("queryBigQueryBillingExport uses column-partitioned or usage_start_time fallback filters", async () => {
  const capturedQueries = [];
  const makeMockFetch = (tableMeta) => async (url, init = {}) => {
    if (url.endsWith("/datasets/gcp_billing_export")) {
      return { ok: true, status: 200, json: async () => ({ location: "US" }) };
    }
    if (url.includes("/datasets/gcp_billing_export/tables")) {
      return { ok: true, status: 200, json: async () => ({ tables: [tableMeta] }) };
    }
    capturedQueries.push(JSON.parse(init.body).query);
    return { ok: true, status: 200, json: async () => ({ rows: [] }) };
  };

  const colRes = await queryBigQueryBillingExport("tok", "p", "012EB1-AAA-BBB", "2026-12-10", {
    fetchImpl: makeMockFetch({
      tableReference: { tableId: "gcp_billing_export_v1_012EB1_AAA_BBB" },
      timePartitioning: { type: "DAY", field: "export_time" },
    }),
  });
  assert.equal(colRes.ok, true);
  assert.equal(colRes.hasRows, false);
  assert.match(capturedQueries[0], /WHERE export_time >= TIMESTAMP\('2026-12-10T00:00:00Z'\)/);

  const unpartRes = await queryBigQueryBillingExport("tok", "p", "012EB1-AAA-BBB", "2026-12-10", {
    fetchImpl: makeMockFetch({
      tableReference: { tableId: "gcp_billing_export_v1_012EB1_AAA_BBB" },
    }),
  });
  assert.equal(unpartRes.ok, true);
  assert.equal(unpartRes.hasRows, false);
  assert.match(capturedQueries[1], /WHERE usage_start_time >= TIMESTAMP\('2026-12-10T00:00:00Z'\)/);
});

test("queryBigQueryBillingExport reports no_table when dataset has no export tables", async () => {
  const mockFetch = async (url) => {
    if (url.endsWith("/datasets/gcp_billing_export")) {
      return { ok: true, status: 200, json: async () => ({ location: "US" }) };
    }
    if (url.includes("/datasets/gcp_billing_export/tables")) {
      return { ok: true, status: 200, json: async () => ({ tables: [] }) };
    }
    throw new Error("Should not call queries endpoint when no table exists");
  };

  const res = await queryBigQueryBillingExport("tok", "p", "012EB1-AAA-BBB", "2026-12-10", {
    fetchImpl: mockFetch,
  });
  assert.deepEqual(res, {
    ok: false,
    stage: "no_table",
    location: "US",
    tableCount: 0,
  });
});

test("queryBigQueryBillingExport sanitizes project and billing identifiers from HTTP 400/403 errors", async () => {
  const mockFetch = async (url) => {
    if (url.endsWith("/datasets/gcp_billing_export")) {
      return { ok: true, status: 200, json: async () => ({ location: "asia-northeast1" }) };
    }
    if (url.includes("/datasets/gcp_billing_export/tables")) {
      return {
        ok: true,
        status: 200,
        json: async () => ({
          tables: [{ tableReference: { tableId: "gcp_billing_export_v1_012EB1_SECRET_999" } }],
        }),
      };
    }
    return {
      ok: false,
      status: 403,
      text: async () =>
        JSON.stringify({
          error: {
            message:
              "Access Denied: Table secret-proj-999:gcp_billing_export.gcp_billing_export_v1_012EB1_SECRET_999 for billing 012EB1-SECRET-999",
          },
        }),
    };
  };

  const res = await queryBigQueryBillingExport(
    "tok",
    "secret-proj-999",
    "012EB1-SECRET-999",
    "2026-12-10",
    { fetchImpl: mockFetch },
  );

  assert.equal(res.ok, false);
  assert.equal(res.stage, "query");
  assert.equal(res.status, 403);
  assert.equal(res.location, "asia-northeast1");
  assert.doesNotMatch(res.errorSummary, /secret-proj-999/);
  assert.doesNotMatch(res.errorSummary, /012EB1-SECRET-999/);
  assert.doesNotMatch(res.errorSummary, /012EB1_SECRET_999/);
  assert.match(res.errorSummary, /antigravity-pj-xxxxxx/);
  assert.equal(
    redactBqIdentifiers("proj=secret-proj-999 id=012EB1-SECRET-999 tbl=012EB1_SECRET_999", "secret-proj-999", "012EB1-SECRET-999"),
    "proj=antigravity-pj-xxxxxx id=012EB1-xxxxxx-xxxxxx tbl=012EB1_xxxxxx_xxxxxx",
  );
});
