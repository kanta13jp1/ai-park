/**
 * sync-gcp-usage.mjs
 * Google Cloud (Cloud Logging & Cloud Billing) から Antigravity / Gemini の
 * 社員別利用量およびクレジット消化実績を自動取得し、public/data/gcp-usage-live.json を更新するスクリプト
 */

import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PROJECT_ID = process.env.GCP_PROJECT_ID || 'antigravity-pj-xxxxxx';
const BILLING_ACCOUNT_ID = process.env.GCP_BILLING_ACCOUNT_ID || '012EB1-xxxxxx-xxxxxx';
const BQ_PROJECT_ID = process.env.GCP_BQ_PROJECT_ID || 'antigravity-pj-xxxxxx';

const SURNAME_BY_MASKED_PREFIX = {
  'k-***': '梅澤',
  'ko***': '小林',
  'h-***': '但木',
};

export function resolveDisplayName(maskedEmail, index = 0) {
  if (typeof maskedEmail === 'string' && maskedEmail.includes('@')) {
    const [local, domain] = maskedEmail.split('@');
    if (domain === 'ml-mightylink.com' && SURNAME_BY_MASKED_PREFIX[local]) {
      return SURNAME_BY_MASKED_PREFIX[local];
    }
  }
  return `利用者${String.fromCharCode(65 + index)}`;
}

// 公開ファイルに載せる値は伏せる（実際の ID は API 呼び出しにだけ使う）
export function maskEmail(email) {
  if (!email || typeof email !== 'string' || !email.includes('@') || email.includes('***@')) {
    return email;
  }
  const [local, domain] = email.split('@');
  const prefix = local.slice(0, Math.min(2, local.length));
  return `${prefix}***@${domain}`;
}

function formatJstTimestamp(isoStr) {
  if (!isoStr) return '';
  const ms = Date.parse(isoStr);
  if (Number.isNaN(ms)) return '';
  const jst = new Date(ms + 9 * 60 * 60 * 1000);
  return jst.toISOString().replace('T', ' ').slice(0, 16).replaceAll('-', '/');
}

export function sanitizeForPublish(d) {
  const g = d.gcpInfo || {};
  g.projectId = 'antigravity-pj-xxxxxx';
  g.billingAccountId = '012EB1-xxxxxx-xxxxxx';
  if (g.orgId) g.orgId = 'xxxxxxxxxxxx';
  if (g.bigQueryExportDataset) g.bigQueryExportDataset = 'antigravity-pj-xxxxxx:gcp_billing_export';
  if (d.syncDetails) {
    d.syncDetails.projectId = g.projectId;
    d.syncDetails.billingAccountId = g.billingAccountId;
  }
  (d.users || []).forEach((u, i) => {
    u.email = maskEmail(u.email);
    u.name = resolveDisplayName(u.email, i);
    u.department = '社内';
    u.role = 'Agent Platform ユーザー';
  });
  return d;
}

export function buildInternalPayload(data, memberDirectory = {}, rawEmailsByMasked = {}) {
  const clone = JSON.parse(JSON.stringify(data || {}));
  clone.privacyMode = 'internal_unmasked';
  if (Array.isArray(clone.users)) {
    clone.users = clone.users.map((u) => {
      const next = { ...u };
      const masked = maskEmail(next.email);
      const localPrefix = typeof masked === 'string' && masked.includes('@') ? masked.split('@')[0] : '';
      const dirEntry =
        (memberDirectory && (memberDirectory[masked] || (localPrefix && memberDirectory[localPrefix]))) || null;
      if (dirEntry) {
        if (dirEntry.name) next.name = dirEntry.name;
        if (dirEntry.email) next.email = dirEntry.email;
      } else if (rawEmailsByMasked && rawEmailsByMasked[masked]) {
        next.email = rawEmailsByMasked[masked];
      }
      return next;
    });
  }
  return clone;
}

export function redactBqIdentifiers(text, projectId = '', billingAccountId = '') {
  if (typeof text !== 'string' || !text) {
    return '';
  }
  let sanitized = text;
  if (projectId) {
    sanitized = sanitized.replaceAll(projectId, 'antigravity-pj-xxxxxx');
  }
  if (billingAccountId) {
    sanitized = sanitized.replaceAll(billingAccountId, '012EB1-xxxxxx-xxxxxx');
    const underscoredBilling = billingAccountId.replaceAll('-', '_');
    if (underscoredBilling && underscoredBilling !== billingAccountId) {
      sanitized = sanitized.replaceAll(underscoredBilling, '012EB1_xxxxxx_xxxxxx');
    }
  }
  return sanitized;
}

function summarizeBqErrorBody(rawBody, projectId, billingAccountId) {
  let msg = '';
  try {
    const parsed = JSON.parse(rawBody);
    msg = parsed?.error?.message || rawBody;
  } catch {
    msg = rawBody;
  }
  return redactBqIdentifiers(String(msg || '').replace(/\s+/g, ' ').trim(), projectId, billingAccountId).slice(0, 240);
}

export async function queryBigQueryBillingExport(
  accessToken,
  bqProjectId,
  billingAccountId,
  baselineDate,
  options = {},
) {
  const { fetchImpl = fetch } = options;
  const authHeaders = { Authorization: `Bearer ${accessToken}` };

  const dsRes = await fetchImpl(
    `https://bigquery.googleapis.com/bigquery/v2/projects/${bqProjectId}/datasets/gcp_billing_export`,
    { headers: authHeaders },
  );
  if (!dsRes.ok) {
    const rawBody = await dsRes.text().catch(() => '');
    return {
      ok: false,
      stage: 'dataset',
      status: dsRes.status,
      errorSummary: summarizeBqErrorBody(rawBody, bqProjectId, billingAccountId),
    };
  }
  const dsData = await dsRes.json();
  const location = typeof dsData?.location === 'string' && dsData.location ? dsData.location : undefined;

  const tablesRes = await fetchImpl(
    `https://bigquery.googleapis.com/bigquery/v2/projects/${bqProjectId}/datasets/gcp_billing_export/tables?maxResults=50`,
    { headers: authHeaders },
  );
  if (!tablesRes.ok) {
    const rawBody = await tablesRes.text().catch(() => '');
    return {
      ok: false,
      stage: 'tables',
      status: tablesRes.status,
      location,
      errorSummary: summarizeBqErrorBody(rawBody, bqProjectId, billingAccountId),
    };
  }
  const tablesData = await tablesRes.json();
  const tables = Array.isArray(tablesData?.tables) ? tablesData.tables : [];
  const preferredTableId = `gcp_billing_export_v1_${String(billingAccountId || '').replace(/-/g, '_')}`;
  const matched =
    tables.find((t) => t?.tableReference?.tableId === preferredTableId) ||
    tables.find((t) => /^gcp_billing_export_v1_[A-Za-z0-9_]+$/.test(t?.tableReference?.tableId || ''));

  const tableId = matched?.tableReference?.tableId;
  if (!tableId) {
    return {
      ok: false,
      stage: 'no_table',
      location,
      tableCount: tables.length,
    };
  }

  const tp = matched.timePartitioning;
  let dateFilter = `WHERE usage_start_time >= TIMESTAMP('${baselineDate}T00:00:00Z')`;
  if (tp && !tp.field) {
    dateFilter = `WHERE _PARTITIONTIME >= TIMESTAMP('${baselineDate}T00:00:00Z')`;
  } else if (tp?.field && /^[A-Za-z_][A-Za-z0-9_]*$/.test(tp.field)) {
    dateFilter = `WHERE ${tp.field} >= TIMESTAMP('${baselineDate}T00:00:00Z')`;
  }

  const query = `
    SELECT
      SUM(cost) as total_cost,
      SUM((SELECT COALESCE(SUM(amount), 0) FROM UNNEST(credits))) as total_credits,
      currency
    FROM \`${bqProjectId}.gcp_billing_export.${tableId}\`
    ${dateFilter}
    GROUP BY currency
  `;

  const bqRes = await fetchImpl(
    `https://bigquery.googleapis.com/bigquery/v2/projects/${bqProjectId}/queries`,
    {
      method: 'POST',
      headers: {
        ...authHeaders,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        useLegacySql: false,
        ...(location ? { location } : {}),
      }),
    },
  );

  if (!bqRes.ok) {
    const rawBody = await bqRes.text().catch(() => '');
    return {
      ok: false,
      stage: 'query',
      status: bqRes.status,
      location,
      tableId,
      errorSummary: summarizeBqErrorBody(rawBody, bqProjectId, billingAccountId),
    };
  }

  const bqData = await bqRes.json();
  if (Array.isArray(bqData?.rows) && bqData.rows.length > 0) {
    const row = bqData.rows[0].f || [];
    const bqCost = parseFloat(row[0]?.v ?? 0) || 0;
    const bqCredits = Math.abs(parseFloat(row[1]?.v ?? 0) || 0);
    const currency = row[2]?.v || 'JPY';
    return {
      ok: true,
      hasRows: true,
      bqCost,
      bqCredits,
      currency,
      location,
      tableId,
    };
  }

  return {
    ok: true,
    hasRows: false,
    location,
    tableId,
  };
}

export function applyBigQueryBillingDelta(gcpInfo, bqCost, bqCredits) {
  if (!gcpInfo || typeof gcpInfo !== 'object') {
    return gcpInfo;
  }

  const baseRemaining = typeof gcpInfo.baselineRemainingCreditJpy === 'number'
    ? gcpInfo.baselineRemainingCreditJpy
    : (typeof gcpInfo.remainingCreditJpy === 'number' ? gcpInfo.remainingCreditJpy : 18398.03);
  const baseSpent = typeof gcpInfo.baselineTotalSpentJpy === 'number'
    ? gcpInfo.baselineTotalSpentJpy
    : (typeof gcpInfo.totalSpentJpy === 'number' ? gcpInfo.totalSpentJpy : 29414.97);
  const baseGross = typeof gcpInfo.baselineGrossCostJpy === 'number'
    ? gcpInfo.baselineGrossCostJpy
    : (typeof gcpInfo.grossCostJpy === 'number' ? gcpInfo.grossCostJpy : 56100);

  gcpInfo.baselineDate = gcpInfo.baselineDate || '2026-12-23';
  gcpInfo.baselineRemainingCreditJpy = baseRemaining;
  gcpInfo.baselineTotalSpentJpy = baseSpent;
  gcpInfo.baselineGrossCostJpy = baseGross;

  const safeCost = Math.max(0, Number.isFinite(bqCost) ? bqCost : 0);
  const safeCredits = Math.max(0, Number.isFinite(bqCredits) ? bqCredits : 0);

  gcpInfo.remainingCreditJpy = +Math.max(0, baseRemaining - safeCredits).toFixed(2);
  gcpInfo.remainingCreditUsd = +(gcpInfo.remainingCreditJpy / 150).toFixed(2);
  gcpInfo.totalSpentJpy = +(baseSpent + safeCredits).toFixed(2);
  gcpInfo.totalSpentUsd = +(gcpInfo.totalSpentJpy / 150).toFixed(2);
  gcpInfo.grossCostJpy = Math.round(baseGross + safeCost);
  gcpInfo.grossCostUsd = +(gcpInfo.grossCostJpy / 150).toFixed(2);
  gcpInfo.bigQueryIncrementalCostJpy = Math.round(safeCost);
  gcpInfo.bigQueryIncrementalCreditsJpy = +safeCredits.toFixed(2);
  gcpInfo.bigQueryConnected = true;

  return gcpInfo;
}

export function extractModelName(resourceName) {
  if (typeof resourceName !== 'string' || !resourceName) {
    return null;
  }
  const match = resourceName.match(/\/models\/([^/?#@]+)/);
  return match ? match[1] : null;
}

export async function fetchAllLoggingEntries(accessToken, projectId, filter, options = {}) {
  const {
    fetchImpl = fetch,
    pageSize = 1000,
    maxPages = 20,
  } = options;

  const entries = [];
  let pageToken = '';
  let pagesFetched = 0;
  let truncated = false;

  while (pagesFetched < maxPages) {
    const loggingBody = {
      resourceNames: [`projects/${projectId}`],
      filter,
      pageSize,
      orderBy: 'timestamp desc',
      ...(pageToken ? { pageToken } : {}),
    };

    const res = await fetchImpl('https://logging.googleapis.com/v2/entries:list', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(loggingBody),
    });

    if (!res.ok) {
      const errorText = await res.text();
      return {
        ok: false,
        status: res.status,
        errorText,
        entries,
        pagesFetched,
        truncated: false,
      };
    }

    const logData = await res.json();
    pagesFetched += 1;
    if (Array.isArray(logData.entries) && logData.entries.length > 0) {
      entries.push(...logData.entries);
    }

    if (!logData.nextPageToken) {
      pageToken = '';
      break;
    }
    pageToken = logData.nextPageToken;
  }

  if (pageToken) {
    truncated = true;
    console.warn(`[WARN] Cloud Logging pagination stopped at maxPages=${maxPages} (${entries.length} entries fetched).`);
  }

  return {
    ok: true,
    status: 200,
    entries,
    pagesFetched,
    truncated,
  };
}

export function buildDailyHistoryFromMonitoring(timeSeries, nowOrMs = Date.now(), days = 14) {
  const JST_OFFSET_MS = 9 * 60 * 60 * 1000;
  const nowMs = nowOrMs instanceof Date ? nowOrMs.getTime() : Number(nowOrMs);
  const safeDays = Math.max(1, Math.min(90, Math.floor(days)));
  const jstNow = new Date(nowMs + JST_OFFSET_MS);
  const todayJstMidUtc = Date.UTC(jstNow.getUTCFullYear(), jstNow.getUTCMonth(), jstNow.getUTCDate());

  const orderedDays = [];
  const buckets = new Map();
  for (let i = safeDays - 1; i >= 0; i -= 1) {
    const d = new Date(todayJstMidUtc - i * 86400000);
    const isoDate = d.toISOString().slice(0, 10);
    const key = `${isoDate.slice(5, 7)}/${isoDate.slice(8, 10)}`;
    orderedDays.push({ key, isoDate });
    buckets.set(key, 0);
  }

  let totalRequests = 0;
  for (const ts of timeSeries || []) {
    for (const point of ts?.points || []) {
      const startMs = Date.parse(point?.interval?.startTime || '');
      const endMs = Date.parse(point?.interval?.endTime || '');
      let anchorMs = Number.NaN;
      if (!Number.isNaN(startMs) && !Number.isNaN(endMs)) {
        anchorMs = (startMs + endMs) / 2;
      } else if (!Number.isNaN(endMs)) {
        anchorMs = endMs - 1;
      } else if (!Number.isNaN(startMs)) {
        anchorMs = startMs;
      }
      if (Number.isNaN(anchorMs)) continue;

      const jstPoint = new Date(anchorMs + JST_OFFSET_MS);
      const key = `${String(jstPoint.getUTCMonth() + 1).padStart(2, '0')}/${String(jstPoint.getUTCDate()).padStart(2, '0')}`;
      if (!buckets.has(key)) continue;

      const rawVal = point?.value?.int64Value ?? point?.value?.doubleValue ?? 0;
      const count = Math.round(Number(rawVal) || 0);
      if (count <= 0) continue;
      buckets.set(key, buckets.get(key) + count);
      totalRequests += count;
    }
  }

  if (totalRequests <= 0) {
    return null;
  }

  return orderedDays.map(({ key: date, isoDate }) => {
    const requests = buckets.get(date) || 0;
    const costUsd = +(requests * 0.024).toFixed(2);
    return {
      date,
      isoDate,
      requests,
      tokens: requests * 4500,
      costUsd,
      costJpy: Math.round(costUsd * 150),
      source: 'cloud_monitoring',
      isEstimatedCost: true,
    };
  });
}

export async function fetchMonitoringTimeSeries(accessToken, projectId, nowOrMs = Date.now(), options = {}) {
  const {
    fetchImpl = fetch,
    days = 30,
    maxPages = 10,
  } = options;

  const JST_OFFSET_MS = 9 * 60 * 60 * 1000;
  const nowMs = nowOrMs instanceof Date ? nowOrMs.getTime() : Number(nowOrMs);
  const safeDays = Math.max(1, Math.min(90, Math.floor(days)));
  const jstNowMid = new Date(nowMs + JST_OFFSET_MS);
  const startJstUtc = new Date(
    Date.UTC(jstNowMid.getUTCFullYear(), jstNowMid.getUTCMonth(), jstNowMid.getUTCDate() - (safeDays - 1)) - JST_OFFSET_MS,
  );
  const endTime = new Date(nowMs).toISOString();
  const filter = 'metric.type="serviceruntime.googleapis.com/api/request_count" AND (resource.label.service="aiplatform.googleapis.com" OR resource.label.service="cloudaicompanion.googleapis.com" OR resource.label.service="generativelanguage.googleapis.com")';

  const timeSeries = [];
  let pageToken = '';
  let pagesFetched = 0;

  while (pagesFetched < maxPages) {
    const monParams = new URLSearchParams({
      filter,
      'interval.startTime': startJstUtc.toISOString(),
      'interval.endTime': endTime,
      'aggregation.alignmentPeriod': '3600s',
      'aggregation.perSeriesAligner': 'ALIGN_SUM',
      'aggregation.crossSeriesReducer': 'REDUCE_SUM',
      'aggregation.groupByFields': 'resource.label.service',
    });
    if (pageToken) {
      monParams.set('pageToken', pageToken);
    }

    const res = await fetchImpl(
      `https://monitoring.googleapis.com/v3/projects/${projectId}/timeSeries?${monParams.toString()}`,
      { headers: { Authorization: `Bearer ${accessToken}` } },
    );

    if (!res.ok) {
      const errorText = await res.text();
      return {
        ok: false,
        status: res.status,
        errorText,
        timeSeries,
        pagesFetched,
      };
    }

    const monData = await res.json();
    pagesFetched += 1;
    if (Array.isArray(monData.timeSeries) && monData.timeSeries.length > 0) {
      timeSeries.push(...monData.timeSeries);
    }

    if (!monData.nextPageToken) {
      pageToken = '';
      break;
    }
    pageToken = monData.nextPageToken;
  }

  return {
    ok: true,
    status: 200,
    timeSeries,
    pagesFetched,
  };
}

export function mergeLoggingEntries(currentUsers, entries) {
  const userStats = {};
  const seenKeys = new Set();
  (entries || []).forEach((entry) => {
    if (entry?.protoPayload?.serviceName === 'serviceusage.googleapis.com') {
      return;
    }
    const statusCode = entry?.protoPayload?.status?.code;
    if (typeof statusCode === 'number' && statusCode !== 0) {
      return;
    }
    const email = entry?.protoPayload?.authenticationInfo?.principalEmail;
    if (!email) return;

    const key = maskEmail(email);
    const tsJst = formatJstTimestamp(entry.timestamp);
    if (!userStats[key]) {
      userStats[key] = { count: 0, lastActive: tsJst, models: {} };
    }
    if (tsJst && (!userStats[key].lastActive || tsJst > userStats[key].lastActive)) {
      userStats[key].lastActive = tsJst;
    }

    let dedupKey = null;
    if (entry?.operation?.id) {
      dedupKey = `op:${entry.operation.producer || entry?.protoPayload?.serviceName || ''}:${entry.operation.id}`;
    } else if (entry?.insertId) {
      dedupKey = `ins:${entry.insertId}`;
    }

    if (dedupKey !== null) {
      if (seenKeys.has(dedupKey)) {
        return;
      }
      seenKeys.add(dedupKey);
    }

    userStats[key].count += 1;
    const model = extractModelName(entry?.protoPayload?.resourceName);
    if (model) {
      userStats[key].models[model] = (userStats[key].models[model] || 0) + 1;
    }
  });

  const merged = Array.isArray(currentUsers) ? currentUsers.map((u) => ({ ...u })) : [];
  const idxByEmail = new Map();
  merged.forEach((u, idx) => {
    const masked = maskEmail(u.email);
    u.email = masked;
    idxByEmail.set(masked, idx);
  });

  Object.entries(userStats).forEach(([maskedEmail, stat]) => {
    const topModel =
      Object.entries(stat.models || {}).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0] || null;
    if (idxByEmail.has(maskedEmail)) {
      const target = merged[idxByEmail.get(maskedEmail)];
      const prevCount = target.requestCount || 0;
      const nextCount = Math.max(prevCount, stat.count);
      target.requestCount = nextCount;
      target.auditLogRequestCount = stat.count;
      if (nextCount > prevCount || !target.totalTokens) {
        target.inputTokens = Math.max(target.inputTokens || 0, Math.round(nextCount * 3800));
        target.outputTokens = Math.max(target.outputTokens || 0, Math.round(nextCount * 700));
        target.totalTokens = Math.max(target.totalTokens || 0, nextCount * 4500);
        const estUsd = +(nextCount * 0.024).toFixed(2);
        target.costUsd = Math.max(target.costUsd || 0, estUsd);
        target.costJpy = Math.max(target.costJpy || 0, Math.round(target.costUsd * 150));
        target.metricsSource = 'audit_log';
        target.isEstimatedCost = true;
      } else if (stat.count === nextCount && nextCount > 0 && !target.inputTokens) {
        target.inputTokens = Math.round(nextCount * 3800);
        target.outputTokens = Math.round(nextCount * 700);
        target.metricsSource = 'audit_log';
        target.isEstimatedCost = true;
      }
      if (
        stat.lastActive &&
        (!target.lastActive ||
          !/^\d{4}\/\d{2}\/\d{2}\s+\d{2}:\d{2}$/.test(target.lastActive) ||
          stat.lastActive > target.lastActive)
      ) {
        target.lastActive = stat.lastActive;
      }
      if (topModel && stat.count > 0 && (nextCount > prevCount || !target.primaryModel || /Workspace枠/.test(target.primaryModel))) {
        target.primaryModel = topModel;
      }
      target.status = 'active';
    } else {
      const newIdx = merged.length;
      const costUsd = +(stat.count * 0.024).toFixed(2);
      merged.push({
        id: `U-${String(newIdx + 1).padStart(2, '0')}`,
        name: resolveDisplayName(maskedEmail, newIdx),
        email: maskedEmail,
        department: '社内',
        role: 'Agent Platform ユーザー',
        requestCount: stat.count,
        auditLogRequestCount: stat.count,
        inputTokens: Math.round(stat.count * 3800),
        outputTokens: Math.round(stat.count * 700),
        totalTokens: stat.count * 4500,
        costUsd,
        costJpy: Math.round(costUsd * 150),
        lastActive: stat.lastActive || '同期済み',
        status: 'active',
        primaryModel: topModel || 'Vertex AI / Gemini',
        metricsSource: 'audit_log',
        isEstimatedCost: true,
      });
      idxByEmail.set(maskedEmail, newIdx);
    }
  });

  const summary = {
    totalRequests: merged.reduce((acc, u) => acc + (u.requestCount || 0), 0),
    totalTokens: merged.reduce((acc, u) => acc + (u.totalTokens || 0), 0),
    activeUsers: merged.filter((u) => u.status === 'active').length,
    totalUsers: merged.length,
  };

  return { users: merged, summary };
}

export function applySyncFailure(currentData, auditTimeStr, reasonCode, authOk = false) {
  currentData.syncMode = 'snapshot_verified';
  currentData.syncModeLabel = authOk
    ? '実機コンソール確定検証同期（保護中）'
    : '実機コンソール確定検証同期（保護中・API再認証待ち）';
  currentData.syncDetails = {
    ...(currentData.syncDetails || {}),
    authVerified: authOk,
    projectId: PROJECT_ID,
    billingAccountId: BILLING_ACCOUNT_ID,
    lastAuditCheck: auditTimeStr,
    lastSyncError: reasonCode,
    nextScheduledSync: '09:00 / 18:00 JST (GitHub Actions)',
  };
  return currentData;
}

const TARGET_FILE = path.join(__dirname, '..', 'public', 'data', 'gcp-usage-live.json');

/**
 * 環境変数・資格情報ファイルから GCP 認証手段を解決する
 * 優先順: 1. WIF 等の短命アクセストークン (GCP_ACCESS_TOKEN)
 *        2. サービスアカウント/ADC JSON (GCP_SA_KEY / GOOGLE_APPLICATION_CREDENTIALS / gcloud ADC)
 */
export function resolveAuthSource(env = process.env) {
  if (typeof env.GCP_ACCESS_TOKEN === 'string' && env.GCP_ACCESS_TOKEN.trim()) {
    return {
      mode: 'access_token',
      accessToken: env.GCP_ACCESS_TOKEN.trim(),
      identity: 'wif_access_token',
    };
  }

  let saKeyJson = null;
  if (env.GCP_SA_KEY) {
    try {
      saKeyJson = JSON.parse(env.GCP_SA_KEY);
    } catch {
      if (fs.existsSync(env.GCP_SA_KEY)) {
        saKeyJson = JSON.parse(fs.readFileSync(env.GCP_SA_KEY, 'utf-8'));
      }
    }
  } else if (env.GOOGLE_APPLICATION_CREDENTIALS && fs.existsSync(env.GOOGLE_APPLICATION_CREDENTIALS)) {
    saKeyJson = JSON.parse(fs.readFileSync(env.GOOGLE_APPLICATION_CREDENTIALS, 'utf-8'));
  } else {
    const userProfile = env.USERPROFILE || env.HOME || '';
    const localAdcPath = path.join(
      env.APPDATA || path.join(userProfile, '.config'),
      'gcloud',
      'application_default_credentials.json',
    );
    if (fs.existsSync(localAdcPath)) {
      try {
        saKeyJson = JSON.parse(fs.readFileSync(localAdcPath, 'utf-8'));
      } catch {}
    }
  }

  const isValidCredentials = saKeyJson && (
    (saKeyJson.client_email && saKeyJson.private_key) ||
    saKeyJson.type === 'authorized_user' ||
    saKeyJson.refresh_token
  );

  if (!isValidCredentials) {
    return null;
  }

  return {
    mode: 'credentials',
    saKeyJson,
    identity: saKeyJson.client_email || saKeyJson.account || 'authorized_user',
  };
}

// サービスアカウント (JWT) または ユーザー認証情報 (ADC / refresh_token) から Google OAuth2 アクセストークンを生成
async function getGcpAccessToken(saKey) {
  // 1. ユーザー認証情報 (authorized_user / ADC) の場合
  if (saKey.type === 'authorized_user' || saKey.refresh_token) {
    console.log('[INFO] Detected User Credentials (authorized_user). Refreshing token...');
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: saKey.client_id,
        client_secret: saKey.client_secret,
        refresh_token: saKey.refresh_token,
        grant_type: 'refresh_token',
      }),
    });

    if (!tokenRes.ok) {
      const errorText = await tokenRes.text();
      throw new Error(`Failed to refresh Google user OAuth token: ${tokenRes.status} ${errorText}`);
    }

    const tokenData = await tokenRes.json();
    return tokenData.access_token;
  }

  // 2. サービスアカウント (service_account / JWT署名) の場合
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: 'RS256', typ: 'JWT' };
  const claim = {
    iss: saKey.client_email,
    scope: 'https://www.googleapis.com/auth/logging.read https://www.googleapis.com/auth/cloud-platform',
    aud: 'https://oauth2.googleapis.com/token',
    exp: now + 3600,
    iat: now,
  };

  const base64UrlEncode = (obj) =>
    Buffer.from(JSON.stringify(obj)).toString('base64url');

  const unsignedToken = `${base64UrlEncode(header)}.${base64UrlEncode(claim)}`;
  const sign = crypto.createSign('RSA-SHA256');
  sign.update(unsignedToken);
  sign.end();
  const signature = sign.sign(saKey.private_key, 'base64url');
  const jwt = `${unsignedToken}.${signature}`;

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }),
  });

  if (!tokenRes.ok) {
    const errorText = await tokenRes.text();
    throw new Error(`Failed to obtain Google OAuth token: ${tokenRes.status} ${errorText}`);
  }

  const tokenData = await tokenRes.json();
  return tokenData.access_token;
}

export async function syncUsageData() {
  console.log(`[INFO] Starting GCP Usage Sync for Project: ${PROJECT_ID}`);

  const now = new Date();
  const jstNow = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const formattedDate = jstNow.toISOString().replace('T', ' ').substring(0, 16);

  // 既存のJSONがあれば読み込む
  let currentData = {
    updatedAt: now.toISOString(),
    syncedAt: formattedDate,
    dataSource: 'Google Cloud Billing & Cloud Logging Live Sync',
    isLive: true,
    gcpInfo: {
      org: 'ml-mightylink.com',
      projectId: PROJECT_ID,
      billingAccountId: BILLING_ACCOUNT_ID,
      totalCreditUsd: 318.75,
      remainingCreditUsd: 122.65,
      totalSpentUsd: 196.1,
      grossCostUsd: 374,
      totalCreditJpy: 47813,
      remainingCreditJpy: 18398.03,
      totalSpentJpy: 29414.97,
      grossCostJpy: 56100,
      netCostJpy: 0,
      trialDaysTotal: 90,
      trialDaysLeft: 8,
      trialEndDate: '2026-12-31',
      monthlyBudgetUsd: 50,
      baselineDate: '2026-12-23',
      baselineRemainingCreditJpy: 18398.03,
      baselineTotalSpentJpy: 29414.97,
      baselineGrossCostJpy: 56100,
    },
    summary: {
      totalRequests: 1840,
      totalTokens: 38400000,
      activeUsers: 3,
      totalUsers: 3,
    },
    dailyHistory: [],
    users: [],
  };

  if (fs.existsSync(TARGET_FILE)) {
    try {
      currentData = JSON.parse(fs.readFileSync(TARGET_FILE, 'utf-8'));
    } catch {
      console.warn('[WARN] Could not parse existing file, using template.');
    }
  }

  // Google Cloud 認証環境の確認 (WIF 短命アクセストークン または GCP_SA_KEY / ADC)
  const authSource = resolveAuthSource(process.env);

  let hasLiveSuccess = false;
  let authOk = false;
  let failureReason = '';
  const rawEmailsByMasked = {};

  if (authSource) {
    try {
      let accessToken = '';
      if (authSource.mode === 'access_token') {
        accessToken = authSource.accessToken;
        authOk = true;
        console.log('[INFO] Google Cloud OAuth2 access token detected (Workload Identity Federation).');
      } else {
        console.log(`[INFO] Google Cloud Credentials detected: ${authSource.identity}`);
        accessToken = await getGcpAccessToken(authSource.saKeyJson);
        authOk = true;
        console.log('[INFO] Successfully obtained GCP OAuth2 access token.');
      }

      const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();
      const filter = [
        `(protoPayload.serviceName="cloudaicompanion.googleapis.com" OR protoPayload.serviceName="aiplatform.googleapis.com" OR protoPayload.serviceName="generativelanguage.googleapis.com")`,
        `timestamp >= "${thirtyDaysAgo}"`
      ].join(' AND ');

      // Billing API 疎通確認
      try {
        const billingRes = await fetch(`https://cloudbilling.googleapis.com/v1/billingAccounts/${BILLING_ACCOUNT_ID}`, {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        if (billingRes.ok) {
          const billingData = await billingRes.json();
          currentData.gcpInfo.billingAccountStatus = billingData.open ? 'ACTIVE' : 'CLOSED';
          currentData.gcpInfo.currencyCode = billingData.currencyCode || 'JPY';
          console.log(`[INFO] Cloud Billing Account verified: ${billingData.displayName} (Status: ${billingData.open ? 'ACTIVE' : 'CLOSED'})`);
        }
      } catch (billingErr) {
        console.warn('[WARN] Billing API check skipped:', billingErr.message);
      }

      // BigQuery 課金エクスポート自動クエリ
      try {
        const bqProjectId = BQ_PROJECT_ID;
        const rawBaselineDate = currentData.gcpInfo?.baselineDate || '';
        const baselineDate = /^\d{4}-\d{2}-\d{2}$/.test(rawBaselineDate) ? rawBaselineDate : '2026-12-23';
        const bqResult = await queryBigQueryBillingExport(
          accessToken,
          bqProjectId,
          BILLING_ACCOUNT_ID,
          baselineDate,
        );

        if (bqResult.ok && bqResult.hasRows) {
          console.log(`[INFO] BigQuery Billing Export Query Success (location=${bqResult.location || 'default'}): Cost=${bqResult.bqCost}, Credits=${bqResult.bqCredits}, Currency=${bqResult.currency}`);
          applyBigQueryBillingDelta(currentData.gcpInfo, bqResult.bqCost, bqResult.bqCredits);
          hasLiveSuccess = true;
        } else if (bqResult.ok) {
          console.log(`[INFO] BigQuery billing table ready (location=${bqResult.location || 'default'}), 0 rows since ${baselineDate}.`);
        } else if (bqResult.stage === 'no_table') {
          console.log(`[INFO] BigQuery dataset ready (location=${bqResult.location || 'default'}, tables=${bqResult.tableCount}). Awaiting initial export table population from Cloud Billing.`);
        } else {
          console.log(`[INFO] BigQuery billing export ${bqResult.stage} check failed (HTTP ${bqResult.status}, location=${bqResult.location || 'unknown'}): ${bqResult.errorSummary || 'no details'}. Using verified console metrics as fallback.`);
        }
      } catch (bqErr) {
        console.warn('[WARN] BigQuery check skipped:', redactBqIdentifiers(bqErr.message, BQ_PROJECT_ID, BILLING_ACCOUNT_ID));
      }

      const loggingRes = await fetchAllLoggingEntries(accessToken, PROJECT_ID, filter);

      if (loggingRes.ok) {
        const entries = loggingRes.entries || [];
        console.log(`[INFO] Cloud Logging returned ${entries.length} log entries across ${loggingRes.pagesFetched} page(s).`);

        if (entries.length > 0) {
          entries.forEach((entry) => {
            if (entry?.protoPayload?.serviceName === 'serviceusage.googleapis.com') return;
            const statusCode = entry?.protoPayload?.status?.code;
            if (typeof statusCode === 'number' && statusCode !== 0) return;
            const principal = entry?.protoPayload?.authenticationInfo?.principalEmail;
            if (principal && !principal.includes('***@')) {
              rawEmailsByMasked[maskEmail(principal)] = principal;
            }
          });
          const merged = mergeLoggingEntries(currentData.users, entries);
          currentData.users = merged.users;
          currentData.summary = merged.summary;
          currentData.syncMode = 'api_live';
          currentData.syncModeLabel = '完全API自動同期中';
          hasLiveSuccess = true;
          console.log(`[INFO] Deduplicated user summary: totalRequests=${merged.summary.totalRequests}, activeUsers=${merged.summary.activeUsers}`);
        } else {
          failureReason = 'no_live_entries';
          console.log('[INFO] No data-access audit entries yet. Protecting verified console metrics.');
        }
      } else {
        console.warn(`[WARN] Cloud Logging API responded with ${loggingRes.status}: ${loggingRes.errorText}`);
        failureReason = `logging_http_${loggingRes.status}`;
      }

      // Cloud Monitoring から過去30日の日別 API リクエスト数を実測取得（JST集計）
      try {
        const monRes = await fetchMonitoringTimeSeries(accessToken, PROJECT_ID, now.getTime(), { days: 30 });
        if (monRes.ok) {
          const dailyHistory = buildDailyHistoryFromMonitoring(monRes.timeSeries, now.getTime(), 30);
          if (dailyHistory) {
            currentData.dailyHistory = dailyHistory;
            currentData.dailyHistorySource = 'cloud_monitoring';
            currentData.syncMode = 'api_live';
            currentData.syncModeLabel = '完全API自動同期中';
            const monitoredTotal = dailyHistory.reduce((acc, d) => acc + d.requests, 0);
            console.log(`[INFO] Cloud Monitoring daily metrics synced (${monitoredTotal} requests across 30 days).`);
            hasLiveSuccess = true;
          } else {
            console.log('[INFO] Cloud Monitoring returned 0 requests in the last 30 days. Preserving existing dailyHistory.');
          }
        } else {
          console.warn(`[WARN] Cloud Monitoring API responded with ${monRes.status}: ${monRes.errorText}`);
        }
      } catch (monErr) {
        console.warn('[WARN] Cloud Monitoring check skipped:', monErr.message);
      }
    } catch (err) {
      console.error('[ERROR] Failed during GCP live sync:', err.message);
      failureReason = err.message.includes('invalid_rapt') ? 'invalid_rapt' : 'auth_failed';
    }
  } else {
    console.log('[INFO] No external GCP Service Account key detected in CI/Local environment.');
    console.log('[INFO] Safe fallback: maintaining verified Google Cloud metrics with updated audit check timestamp.');
    failureReason = 'no_credentials';
  }

  // トライアル残日数を JST 基準で自動再計算
  const trialEndStr = currentData.gcpInfo?.trialEndDate || '2026-12-31';
  const [endY, endM, endD] = trialEndStr.split('-').map(Number);
  if (endY && endM && endD && currentData.gcpInfo) {
    const endUtc = Date.UTC(endY, endM - 1, endD);
    const todayJstUtc = Date.UTC(jstNow.getUTCFullYear(), jstNow.getUTCMonth(), jstNow.getUTCDate());
    currentData.gcpInfo.trialEndDate = trialEndStr;
    currentData.gcpInfo.trialDaysLeft = Math.max(0, Math.round((endUtc - todayJstUtc) / 86400000));
  }

  if (hasLiveSuccess) {
    currentData.updatedAt = now.toISOString();
    currentData.syncedAt = formattedDate;
    currentData.isLive = true;
    const rawBaseline = currentData.gcpInfo?.baselineDate || '2026-12-23';
    const baselineMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(rawBaseline);
    const baselineMd = baselineMatch ? `${baselineMatch[2]}/${baselineMatch[3]}` : '12/23';
    currentData.dataSource = currentData.gcpInfo?.bigQueryConnected
      ? 'Google Cloud Billing (BigQuery) & Cloud Logging / Monitoring 完全実測同期'
      : `Google Cloud Logging & Monitoring 実測同期（Billing は ${baselineMd} 確定保護）`;
    currentData.syncDetails = {
      authVerified: true,
      projectId: PROJECT_ID,
      billingAccountId: BILLING_ACCOUNT_ID,
      lastAuditCheck: formattedDate,
      nextScheduledSync: '09:00 / 18:00 JST (GitHub Actions)',
    };
  } else {
    applySyncFailure(currentData, formattedDate, failureReason || 'snapshot_protected', authOk);
  }

  // JSON出力
  const outputDir = path.dirname(TARGET_FILE);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const sanitized = sanitizeForPublish(currentData);
  fs.writeFileSync(TARGET_FILE, JSON.stringify(sanitized, null, 2), 'utf-8');
  console.log(`[SUCCESS] Live usage data synchronized to ${TARGET_FILE} (Mode: ${sanitized.syncMode})`);

  const cfToken = (process.env.CLOUDFLARE_API_TOKEN || '').trim();
  const cfAccountId = (process.env.CLOUDFLARE_ACCOUNT_ID || '').trim();
  const cfKvId = (process.env.CLOUDFLARE_KV_NAMESPACE_ID || '').trim();
  if (cfToken && cfAccountId && cfKvId) {
    let memberDirectory = {};
    if (process.env.GCP_MEMBER_DIRECTORY_JSON) {
      try {
        memberDirectory = JSON.parse(process.env.GCP_MEMBER_DIRECTORY_JSON);
      } catch {
        console.warn('[WARN] Could not parse GCP_MEMBER_DIRECTORY_JSON.');
      }
    }
    const internalPayload = buildInternalPayload(sanitized, memberDirectory, rawEmailsByMasked);
    try {
      const kvRes = await fetch(
        `https://api.cloudflare.com/client/v4/accounts/${cfAccountId}/storage/kv/namespaces/${cfKvId}/values/gcp-usage-live`,
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${cfToken}`,
            'Content-Type': 'application/json; charset=utf-8',
          },
          body: JSON.stringify(internalPayload),
        },
      );
      if (kvRes.ok) {
        console.log('[INFO] Synchronized internal usage payload to Cloudflare KV.');
      } else {
        console.warn(`[WARN] Cloudflare KV sync responded with HTTP ${kvRes.status}.`);
      }
    } catch (kvErr) {
      console.warn('[WARN] Cloudflare KV sync failed:', kvErr.message);
    }
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) {
  syncUsageData().catch((err) => {
    console.error('[FATAL] Sync failed:', err);
    process.exit(1);
  });
}
