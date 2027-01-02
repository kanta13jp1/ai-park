import assert from "node:assert/strict";
import test from "node:test";
import { mergePreferredGcpUsagePayload } from "../src/lib/gcp-usage-merge.ts";

test("mergePreferredGcpUsagePayload prefers newer static baselineDate while preserving KV internal users", () => {
  const kvPayload = {
    updatedAt: "2026-12-22T16:18:10.485Z",
    syncedAt: "2026-12-23 01:18",
    dataSource: "Google Cloud Logging & Monitoring 実測同期（Billing は 12/16 確定保護）",
    privacyMode: "internal_unmasked",
    gcpInfo: {
      baselineDate: "2026-12-16",
      remainingCreditJpy: 18541.67,
      totalSpentJpy: 29271.33,
      grossCostJpy: 56100,
    },
    users: [{ id: "U-01", name: "実名テスト", email: "user@example.com" }],
  };

  const staticPayload = {
    updatedAt: "2026-12-22T16:18:10.485Z",
    syncedAt: "2026-12-23 01:18",
    dataSource: "Google Cloud Logging & Monitoring 実測同期（Billing は 12/23 確定保護）",
    gcpInfo: {
      baselineDate: "2026-12-23",
      remainingCreditJpy: 18398.03,
      totalSpentJpy: 29414.97,
      grossCostJpy: 56100,
    },
    users: [{ id: "U-01", name: "マスク済み", email: "us***@example.com" }],
  };

  const merged = mergePreferredGcpUsagePayload(kvPayload, staticPayload);
  assert.equal(merged?.gcpInfo?.baselineDate, "2026-12-23");
  assert.equal(merged?.gcpInfo?.remainingCreditJpy, 18398.03);
  assert.equal(merged?.dataSource, staticPayload.dataSource);
  assert.equal(merged?.privacyMode, "internal_unmasked");
  assert.deepEqual(merged?.users, kvPayload.users);
});

test("mergePreferredGcpUsagePayload prefers KV when KV is newer or equal baselineDate and newer updatedAt", () => {
  const kvPayload = {
    updatedAt: "2026-12-24T00:00:00.000Z",
    syncedAt: "2026-12-24 09:00",
    dataSource: "Google Cloud Billing (BigQuery) & Cloud Logging / Monitoring 完全実測同期",
    privacyMode: "internal_unmasked",
    gcpInfo: {
      baselineDate: "2026-12-23",
      remainingCreditJpy: 18100.0,
      bigQueryConnected: true,
    },
    users: [{ id: "U-01", name: "実名テスト", email: "user@example.com" }],
  };

  const staticPayload = {
    updatedAt: "2026-12-23T01:00:00.000Z",
    syncedAt: "2026-12-23 10:00",
    dataSource: "Google Cloud Logging & Monitoring 実測同期（Billing は 12/23 確定保護）",
    gcpInfo: {
      baselineDate: "2026-12-23",
      remainingCreditJpy: 18398.03,
      bigQueryConnected: false,
    },
    users: [{ id: "U-01", name: "マスク済み", email: "us***@example.com" }],
  };

  const merged = mergePreferredGcpUsagePayload(kvPayload, staticPayload);
  assert.equal(merged, kvPayload);
  assert.equal(merged?.gcpInfo?.remainingCreditJpy, 18100.0);
  assert.equal(merged?.gcpInfo?.bigQueryConnected, true);
});

test("mergePreferredGcpUsagePayload falls back cleanly when one side is missing", () => {
  const onlyStatic = { gcpInfo: { baselineDate: "2026-12-23", remainingCreditJpy: 18398.03 } };
  const onlyKv = { gcpInfo: { baselineDate: "2026-12-16", remainingCreditJpy: 18541.67 } };

  assert.equal(mergePreferredGcpUsagePayload(null, onlyStatic), onlyStatic);
  assert.equal(mergePreferredGcpUsagePayload(onlyKv, null), onlyKv);
  assert.equal(mergePreferredGcpUsagePayload(null, null), null);
});

test("mergePreferredGcpUsagePayload ignores non-existent calendar baselineDate values", () => {
  const validStatic = {
    updatedAt: "2026-12-23T01:00:00.000Z",
    gcpInfo: { baselineDate: "2026-12-23", remainingCreditJpy: 18398.03 },
  };
  const invalidFebKv = {
    updatedAt: "2026-12-22T01:00:00.000Z",
    gcpInfo: { baselineDate: "2026-02-31", remainingCreditJpy: 100 },
  };
  const invalidMonthStatic = {
    updatedAt: "2026-12-22T01:00:00.000Z",
    gcpInfo: { baselineDate: "2026-99-99", remainingCreditJpy: 100 },
  };
  const validKv = {
    updatedAt: "2026-12-23T02:00:00.000Z",
    gcpInfo: { baselineDate: "2026-12-23", remainingCreditJpy: 18000.0 },
  };

  const preferValidStatic = mergePreferredGcpUsagePayload(invalidFebKv, validStatic);
  assert.equal(preferValidStatic?.gcpInfo?.baselineDate, "2026-12-23");
  assert.equal(preferValidStatic?.gcpInfo?.remainingCreditJpy, 18398.03);

  const preferValidKv = mergePreferredGcpUsagePayload(validKv, invalidMonthStatic);
  assert.equal(preferValidKv, validKv);
  assert.equal(preferValidKv?.gcpInfo?.remainingCreditJpy, 18000.0);
});
