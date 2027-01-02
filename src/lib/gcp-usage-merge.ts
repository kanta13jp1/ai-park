export interface GcpUsagePayloadLike {
  updatedAt?: string;
  syncedAt?: string;
  dataSource?: string;
  privacyMode?: string;
  syncMode?: string;
  syncModeLabel?: string;
  gcpInfo?: {
    baselineDate?: string;
    remainingCreditJpy?: number;
    [key: string]: unknown;
  };
  users?: unknown[];
  dailyHistory?: unknown[];
  [key: string]: unknown;
}

const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

function isValidIsoDate(raw: string): boolean {
  const m = ISO_DATE_RE.exec(raw);
  if (!m) return false;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
}

function getBaselineDate(payload: GcpUsagePayloadLike | null | undefined): string {
  const raw = payload?.gcpInfo?.baselineDate;
  return typeof raw === "string" && isValidIsoDate(raw) ? raw : "";
}

function getUpdatedMs(payload: GcpUsagePayloadLike | null | undefined): number {
  const raw = payload?.updatedAt;
  if (typeof raw !== "string" || !raw) return Number.NaN;
  const ms = Date.parse(raw);
  return Number.isNaN(ms) ? Number.NaN : ms;
}

/**
 * Cloudflare KV（社内限定・実名保持）と静的 JSON（デプロイ同梱）の両方を取得できた際に、
 * より新しい Billing 基準日（baselineDate）または updatedAt の情報を優先しつつ、
 * KV の社内専用ユーザー情報（privacyMode === "internal_unmasked"）を保持してマージする。
 */
export function mergePreferredGcpUsagePayload<T extends GcpUsagePayloadLike>(
  kvPayload: T | null | undefined,
  staticPayload: T | null | undefined,
): T | null {
  if (!kvPayload && !staticPayload) return null;
  if (!kvPayload) return staticPayload ?? null;
  if (!staticPayload) return kvPayload;

  const kvBaseline = getBaselineDate(kvPayload);
  const staticBaseline = getBaselineDate(staticPayload);

  let preferStatic = false;
  if (staticBaseline && (!kvBaseline || staticBaseline > kvBaseline)) {
    preferStatic = true;
  } else if (kvBaseline === staticBaseline) {
    const kvMs = getUpdatedMs(kvPayload);
    const staticMs = getUpdatedMs(staticPayload);
    if (!Number.isNaN(staticMs) && (Number.isNaN(kvMs) || staticMs > kvMs)) {
      preferStatic = true;
    }
  }

  if (!preferStatic) {
    return kvPayload;
  }

  const hasUnmaskedUsers =
    kvPayload.privacyMode === "internal_unmasked" && Array.isArray(kvPayload.users);

  return {
    ...kvPayload,
    ...staticPayload,
    gcpInfo: {
      ...(kvPayload.gcpInfo || {}),
      ...(staticPayload.gcpInfo || {}),
    },
    ...(hasUnmaskedUsers
      ? {
          privacyMode: kvPayload.privacyMode,
          users: kvPayload.users,
        }
      : {}),
  } as T;
}
