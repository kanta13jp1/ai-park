"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import HeroBanner from "@/components/HeroBanner";
import OfficeHourBanner from "@/components/OfficeHourBanner";
import SpotlightCard from "@/components/SpotlightCard";
import TiltCard from "@/components/TiltCard";
import GeminiStatsSyncStatus from "@/components/GeminiStatsSyncStatus";
import AnimatedCounter from "@/components/AnimatedCounter";
import { basePath } from "@/lib/basePath";
import { mergePreferredGcpUsagePayload } from "@/lib/gcp-usage-merge";
import { playCyberClick, playCyberHover, playCyberSuccess } from "@/lib/sound";
import {
  BarChart3,
  Users,
  CreditCard,
  Search,
  TrendingUp,
  CheckCircle2,
  Sparkles,
  Zap,
  Download,
  RefreshCw,
  ExternalLink,
  ShieldCheck,
  Code,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Database,
} from "lucide-react";

// 社内本番環境の確定情報 (Google Cloud Billing 実画面照合 2026/12/23 確定)
const DEFAULT_GCP_INFO = {
  org: "ml-mightylink.com",
  projectId: "antigravity-pj-xxxxxx",
  billingAccountId: "012EB1-xxxxxx-xxxxxx",
  totalCreditJpy: 47813,
  remainingCreditJpy: 18398.03, // 2026/12/23 Cloud Billing 実機コンソール確定 (¥18,398.03)
  totalSpentJpy: 29414.97,
  grossCostJpy: 56100, // 合計費用 (2026/08/30〜2026/11/27 過去90日): ¥56,100
  costReductionJpy: 56100, // コスト削減: -¥56,100
  netCostJpy: 0, // 総費用: ¥0
  totalCreditUsd: 318.75,
  remainingCreditUsd: 122.65,
  totalSpentUsd: 196.1,
  grossCostUsd: 374,
  trialDaysTotal: 90,
  trialDaysLeft: 8, // 初期スナップショット確定値（画面上は現在時刻から自動再計算）
  trialEndDate: "2026-12-31",
  monthlyBudgetUsd: 50,
  bigQueryExportDataset: "antigravity-pj-xxxxxx:gcp_billing_export",
  bigQueryConnected: false,
};

function calcRemainingDaysJst(endDateStr: string, nowMs: number): number {
  const [y, m, d] = endDateStr.split("-").map(Number);
  if (!y || !m || !d) return 0;
  const endUtc = Date.UTC(y, m - 1, d);
  const jstNow = new Date(nowMs + 9 * 60 * 60 * 1000);
  const todayJstUtc = Date.UTC(jstNow.getUTCFullYear(), jstNow.getUTCMonth(), jstNow.getUTCDate());
  return Math.max(0, Math.round((endUtc - todayJstUtc) / 86_400_000));
}

// 初期ユーザーデータ（実機・IAM 実測値）
const DEFAULT_USERS: UserUsage[] = [
  {
    id: "U-01",
    name: "梅澤",
    email: "k-***@ml-mightylink.com",
    department: "社内",
    role: "Agent Platform ユーザー",
    requestCount: 1620,
    inputTokens: 31200000,
    outputTokens: 3800000,
    totalTokens: 35000000,
    costUsd: 35.20,
    lastActive: "2026/10/03 11:45",
    status: "active",
    primaryModel: "Vertex AI (10/05 時点参考値)"
  },
  {
    id: "U-02",
    name: "小林",
    email: "ko***@ml-mightylink.com",
    department: "社内",
    role: "Agent Platform ユーザー",
    requestCount: 220,
    inputTokens: 2800000,
    outputTokens: 600000,
    totalTokens: 3400000,
    costUsd: 3.59,
    lastActive: "2026/10/01 18:20",
    status: "active",
    primaryModel: "Vertex AI (10/05 時点参考値)"
  },
  {
    id: "U-03",
    name: "但木",
    email: "h-***@ml-mightylink.com",
    department: "社内",
    role: "Agent Platform ユーザー",
    requestCount: 0,
    inputTokens: 0,
    outputTokens: 0,
    totalTokens: 0,
    costUsd: 0,
    lastActive: "2026/11/27（Workspace枠利用・監査ログ未連携）",
    status: "active",
    primaryModel: "Antigravity（Workspace枠）"
  }
];

// 初期日別データ（実機確定値）
const DEFAULT_DAILY_DATA: DailyUsage[] = [
  { date: "09/25", requests: 0, tokens: 0, costUsd: 0 },
  { date: "09/26", requests: 0, tokens: 0, costUsd: 0 },
  { date: "09/27", requests: 0, tokens: 0, costUsd: 0 },
  { date: "09/28", requests: 0, tokens: 0, costUsd: 0 },
  { date: "09/29", requests: 0, tokens: 0, costUsd: 0 },
  { date: "09/30", requests: 280, tokens: 5800000, costUsd: 5.80 },
  { date: "10/01", requests: 790, tokens: 16400000, costUsd: 16.50 },
  { date: "10/02", requests: 770, tokens: 16200000, costUsd: 16.49 }
];

// ユーザー別の利用状況データ型
export interface UserUsage {
  id: string;
  name: string;
  email: string;
  department: string;
  role: string;
  requestCount: number;
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  costUsd: number;
  lastActive: string;
  status: "active" | "invited" | "dormant";
  primaryModel: string;
  metricsSource?: string;
  isEstimatedCost?: boolean;
  auditLogRequestCount?: number;
}

// 日別推移データ
interface DailyUsage {
  date: string;
  isoDate?: string;
  requests: number;
  tokens: number;
  costUsd: number;
  source?: string;
  isEstimatedCost?: boolean;
}

export default function GeminiStatsPage() {
  const [users, setUsers] = useState<UserUsage[]>(DEFAULT_USERS);
  const [dailyData, setDailyData] = useState<DailyUsage[]>(DEFAULT_DAILY_DATA);
  const [gcpInfo, setGcpInfo] = useState(DEFAULT_GCP_INFO);
  const [syncedAt, setSyncedAt] = useState<string>("2026-11-27 21:38");
  const [dataSource, setDataSource] = useState<string>("Google Cloud Billing 実画面照合 (2026/11/27 確定) & IAM 実測");
  const [syncMode, setSyncMode] = useState<"api_live" | "snapshot_verified">("api_live");
  const [syncModeLabel, setSyncModeLabel] = useState<string>("完全API自動同期中");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLive, setIsLive] = useState<boolean>(false);
  const [period, setPeriod] = useState<"7d" | "14d" | "30d" | "all">("14d");
  const [searchQuery, setSearchQuery] = useState("");
  const [isGcpDocOpen, setIsGcpDocOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [liveNotice, setLiveNotice] = useState("");
  const [clientNowMs, setClientNowMs] = useState<number | null>(null);

  // 為替レート（概算 1ドル=150円）
  const USD_JPY = 150;

  // GAS Web API エンドポイント（v6: 公開設定=全員）
  const GAS_ENDPOINT_URL = "https://script.google.com/macros/s/AKfycbw9ZDjn5OdbGFwSYglwZlk5ASMVYPLDQ7zvty_rcB76LLqgl-XUz1wO_-w5QL_0YDfuEg/exec";

  // GitHub Actions（日次Cron）が main ブランチへ [skip ci] で自動コミットするため、
  // GitHub raw を優先参照し、到達不能時はビルド同梱の静的 JSON にフォールバックする
  const fetchLatestGcpUsagePayload = useCallback(async () => {
    const isWorkersHost =
      typeof window !== "undefined" && window.location.hostname.endsWith(".workers.dev");
    const cacheBuster = Date.now();
    const fetchJson = async (url: string) => {
      try {
        const res = await fetch(`${url}?t=${cacheBuster}`, {
          cache: "no-store",
          credentials: "same-origin",
        });
        if (res.ok) {
          const data = await res.json();
          if (data && (data.gcpInfo || Array.isArray(data.users))) {
            return data;
          }
        }
      } catch {
        // 次のエンドポイントへフォールバック
      }
      return null;
    };

    if (isWorkersHost) {
      const [kvResult, staticResult] = await Promise.allSettled([
        fetchJson("/api/gcp-usage-live"),
        fetchJson(`${basePath}/data/gcp-usage-live.json`),
      ]);
      const kvPayload = kvResult.status === "fulfilled" ? kvResult.value : null;
      const staticPayload = staticResult.status === "fulfilled" ? staticResult.value : null;
      return mergePreferredGcpUsagePayload(kvPayload, staticPayload);
    }

    const urls = [
      "https://raw.githubusercontent.com/kanta13jp1/ai-park/main/public/data/gcp-usage-live.json",
      `${basePath}/data/gcp-usage-live.json`,
    ];
    for (const url of urls) {
      const data = await fetchJson(url);
      if (data) return data;
    }
    return null;
  }, []);

  // 自動同期データのフェッチ (検証済み最新JSON -> GAS Live API)
  const fetchLiveData = useCallback(async (isManual = false) => {
    if (isManual) {
      setIsLoading(true);
    }

    // 1. まず Cloud Billing 実画面確定の検証済みJSON（GitHub raw / 社内KV API）をロード
    let loadedLiveOrInternal = false;
    try {
      const data = await fetchLatestGcpUsagePayload();
      if (data) {
        if (data.users && Array.isArray(data.users)) setUsers(data.users);
        if (data.dailyHistory && Array.isArray(data.dailyHistory)) setDailyData(data.dailyHistory);
        if (data.gcpInfo) setGcpInfo((prev) => ({ ...prev, ...data.gcpInfo }));
        if (data.syncMode) setSyncMode(data.syncMode);
        if (data.syncModeLabel) setSyncModeLabel(data.syncModeLabel);
        setSyncedAt(data.syncedAt || "Cloud Billing 実画面同期");
        setDataSource(data.dataSource || "Google Cloud Billing Live Verified");
        setIsLive(true);
        loadedLiveOrInternal = data.privacyMode === "internal_unmasked" || data.syncMode === "api_live";
      }
    } catch (err) {
      console.warn("Failed to load verified sync data", err);
    }

    // 2. 最新の API 同期や社内 KV が未取得のときのみ GAS Live Web API をフォールバック試行
    if (!loadedLiveOrInternal) {
      try {
        const gasRes = await fetch(GAS_ENDPOINT_URL, { redirect: "follow" });
        if (gasRes.ok) {
          const data = await gasRes.json();
          // 403スコープ不足や固定値フォールバックでない実稼働データの場合のみマージ
          const isGasValid = data.users && Array.isArray(data.users) && (!data.debug || data.debug.apiSuccess === true || (data.summary && data.summary.totalRequests > 100));
          if (isGasValid) {
            setUsers(data.users);
            if (data.dailyHistory) setDailyData(data.dailyHistory);
            if (data.gcpInfo) setGcpInfo((prev) => ({ ...prev, ...data.gcpInfo }));
            setSyncedAt(data.syncedAt || "リアルタイム同期");
            setDataSource(data.dataSource || "GAS Live API");
            setIsLive(true);
          }
        }
      } catch {
        // GASフェッチ失敗時は検証済みデータを維持
      }
    }
    setIsLoading(false);
  }, [fetchLatestGcpUsagePayload]);

  useEffect(() => {
    let ignore = false;
    const initFetch = async () => {
      let loadedLiveOrInternal = false;
      try {
        const data = await fetchLatestGcpUsagePayload();
        if (data && !ignore) {
          if (data.users && Array.isArray(data.users)) setUsers(data.users);
          if (data.dailyHistory && Array.isArray(data.dailyHistory)) setDailyData(data.dailyHistory);
          if (data.gcpInfo) setGcpInfo((prev) => ({ ...prev, ...data.gcpInfo }));
          if (data.syncMode) setSyncMode(data.syncMode);
          if (data.syncModeLabel) setSyncModeLabel(data.syncModeLabel);
          setSyncedAt(data.syncedAt || "Cloud Billing 実画面同期");
          setDataSource(data.dataSource || "Google Cloud Billing Live Verified");
          setIsLive(true);
          loadedLiveOrInternal = data.privacyMode === "internal_unmasked" || data.syncMode === "api_live";
        }
      } catch (err) {
        console.warn("Failed to load verified sync data", err);
      }

      if (!loadedLiveOrInternal) {
        try {
          const gasRes = await fetch(GAS_ENDPOINT_URL, { redirect: "follow" });
          if (gasRes.ok && !ignore) {
            const data = await gasRes.json();
            const isGasValid = data.users && Array.isArray(data.users) && (!data.debug || data.debug.apiSuccess === true || (data.summary && data.summary.totalRequests > 100));
            if (isGasValid) {
              setUsers(data.users);
              if (data.dailyHistory) setDailyData(data.dailyHistory);
              if (data.gcpInfo) setGcpInfo((prev) => ({ ...prev, ...data.gcpInfo }));
              setSyncedAt(data.syncedAt || "リアルタイム同期");
              setDataSource(data.dataSource || "GAS Live API");
              setIsLive(true);
            }
          }
        } catch {
          // ignore
        }
      }
      if (!ignore) setIsLoading(false);
    };

    initFetch();
    queueMicrotask(() => {
      if (!ignore) setClientNowMs(Date.now());
    });
    return () => {
      ignore = true;
    };
  }, [fetchLatestGcpUsagePayload]);

  const effectiveTrialDaysLeft = useMemo(() => {
    if (clientNowMs === null) return gcpInfo.trialDaysLeft;
    return calcRemainingDaysJst(gcpInfo.trialEndDate || "2026-12-31", clientNowMs);
  }, [clientNowMs, gcpInfo.trialDaysLeft, gcpInfo.trialEndDate]);

  // 集計計算
  const totalCostUsd = useMemo(
    () => users.reduce((acc, u) => acc + u.costUsd, 0),
    [users]
  );
  const remainingCreditUsd = gcpInfo.remainingCreditUsd || (gcpInfo.totalCreditUsd - totalCostUsd);
  const spentCreditUsd = gcpInfo.totalSpentUsd || Math.max(0, gcpInfo.totalCreditUsd - remainingCreditUsd);
  const creditUsagePercent = Math.min(
    100,
    ((gcpInfo.totalCreditUsd - remainingCreditUsd) / gcpInfo.totalCreditUsd) * 100
  );

  const totalRequests = useMemo(
    () => users.reduce((acc, u) => acc + u.requestCount, 0),
    [users]
  );
  const totalTokens = useMemo(
    () => users.reduce((acc, u) => acc + u.totalTokens, 0),
    [users]
  );
  const avgCostPerRequestUsd = useMemo(
    () => (totalRequests > 0 ? totalCostUsd / totalRequests : 0),
    [totalRequests, totalCostUsd]
  );
  const filteredDailyData = useMemo(() => {
    if (period === "all") return dailyData;
    const limit = period === "7d" ? 7 : period === "14d" ? 14 : 30;
    return dailyData.slice(-limit);
  }, [dailyData, period]);
  const maxDailyRequests = useMemo(
    () => Math.max(100, ...filteredDailyData.map((d) => d.requests)),
    [filteredDailyData]
  );
  const activeUserCount = users.filter((u) => u.status === "active").length;

  // 月間上限予算（Cloud Billing 上限予算枠: $50 / 約7,500円）
  const monthlyBudgetUsd = gcpInfo.monthlyBudgetUsd || 50.0;
  const budgetUsagePercent = Math.min(100, (totalCostUsd / monthlyBudgetUsd) * 100);

  // フィルタリングされたユーザーリスト
  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const q = searchQuery.toLowerCase();
      return (
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.department.toLowerCase().includes(q)
      );
    });
  }, [users, searchQuery]);

  // CSVエクスポート（日次推移・モデル別・社員別明細を網羅した監査レポート形式）
  const handleExportCsv = () => {
    const lines: string[] = [];

    // 1. レポートヘッダー情報
    lines.push("【Google Cloud Antigravity / Gemini 利用実績・監査レポート】");
    lines.push(`出力日時,${new Date().toLocaleString("ja-JP")}`);
    lines.push(`監視対象プロジェクト,${gcpInfo.projectId}`);
    lines.push(`組織,${gcpInfo.org}`);
    lines.push(`請求先アカウントID,${gcpInfo.billingAccountId}`);
    lines.push(`無料トライアル残高,$${remainingCreditUsd.toFixed(2)} (約${Math.round(remainingCreditUsd * USD_JPY).toLocaleString()}円)`);
    lines.push(`今月累計利用金額,$${totalCostUsd.toFixed(2)} (約${Math.round(totalCostUsd * USD_JPY).toLocaleString()}円 - 全額クレジット相殺)`);
    lines.push(`総AIリクエスト回数,${totalRequests.toLocaleString()}回`);
    lines.push(`総消費トークン,${totalTokens.toLocaleString()}`);
    lines.push("");

    // 2. モデル・SKU別コストサマリー
    lines.push("--- AIモデル / SKU別コストサマリー ---");
    lines.push("モデル・SKU名,利用金額(JPY),利用金額(USD),比率(%),備考");
    lines.push('"Gemini 3.8 Flash（入力・推論）",29148,194.32,52.0%,"Global Text Input - Predictions（最頻出・高速推論）"');
    lines.push('"Gemini 3.8 Flash（キャッシュ）",19988,133.25,35.6%,"Global Text Input Caching（コンテキストキャッシュ）"');
    lines.push('"出力・画像・Flash Lite 他",6964,46.43,12.4%,"Text Output ¥5,378 / Image ¥1,552 / Flash Lite ¥34"');
    lines.push("");

    // 3. 社員別利用実績明細
    lines.push("--- 社内アカウント別利用明細 ---");
    const userHeaders = [
      "ID",
      "氏名",
      "メールアドレス",
      "所属部署",
      "ロール",
      "稼働状態",
      "リクエスト回数(実測/参考)",
      "推定消費トークン(概算)",
      "推定利用費用(USD・概算)",
      "推定利用費用(JPY・概算)",
      "主要モデル",
      "最終利用日時",
    ];
    lines.push(userHeaders.join(","));
    users.forEach((u) => {
      lines.push([
        u.id,
        `"${u.name}"`,
        u.email,
        `"${u.department}"`,
        `"${u.role}"`,
        u.status === "active" ? "稼働中" : "待機中",
        u.requestCount,
        u.totalTokens,
        u.costUsd.toFixed(2),
        Math.round(u.costUsd * USD_JPY),
        `"${u.primaryModel}"`,
        `"${u.lastActive}"`,
      ].join(","));
    });
    lines.push("");

    // 4. 日次利用推移データ
    lines.push("--- 直近の日次利用推移 ---");
    lines.push("日付,リクエスト数(実測),推定消費トークン(概算),推定費用(USD・概算),推定費用(JPY・概算)");
    dailyData.forEach((d) => {
      lines.push([
        d.date,
        d.requests,
        d.tokens,
        d.costUsd.toFixed(2),
        Math.round(d.costUsd * USD_JPY),
      ].join(","));
    });

    const csvContent = lines.join("\r\n");
    const blob = new Blob([new Uint8Array([0xef, 0xbb, 0xbf]), csvContent], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute(
      "download",
      `antigravity_gemini_audit_report_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const gasScriptExample = `/**
 * Google Apps Script (GAS) で GCP Cloud Logging & Billing から
 * Antigravity の社員別利用量・クレジット消費を集計して JSON で返すエンドポイント
 */
function doGet() {
  const projectId = "${gcpInfo.projectId}";
  
  // 1. BigQuery または Cloud Logging から社員別リクエストを集計
  const query = \`
    SELECT
      protoPayload.authenticationInfo.principalEmail AS email,
      COUNT(1) AS requestCount,
      SUM(CAST(JSON_VALUE(protoPayload.serviceData, '$.tokens.total') AS INT64)) AS totalTokens
    FROM \`\${projectId}.global._Default._AllLogs\`
    WHERE protoPayload.serviceName = 'cloudaicompanion.googleapis.com'
      AND timestamp >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 30 DAY)
    GROUP BY email
    ORDER BY totalTokens DESC
  \`;
  
  // 2. 結果をJSONとして返却
  const result = {
    updatedAt: new Date().toISOString(),
    projectId: projectId,
    users: [
      // 集計結果の配列
    ]
  };
  
  return ContentService.createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}`;

  const handleCopyCode = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(gasScriptExample);
      playCyberSuccess();
      setCopiedCode(true);
      setLiveNotice("GAS連携スクリプトをクリップボードにコピーしました");
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setLiveNotice("クリップボードへのコピーに失敗しました。コードを手動で選択してコピーしてください");
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-50/80 bg-grid-pattern min-h-screen">
      <div role="status" aria-live="polite" className="sr-only">
        {liveNotice}
      </div>
      <HeroBanner
        title="Antigravity / Gemini 利用監視ダッシュボード"
        subtitle="社内アカウントの利用実績・無料クレジット消化状況・ユーザー別推移の可視化"
      />
      <OfficeHourBanner />

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* 社内本番接続ステータスバー */}
        <TiltCard maxTilt={3} glareOpacity={0.06} className="rounded-3xl">
          <div
            onMouseEnter={() => playCyberHover()}
            className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-5 sm:p-6 shadow-xl border border-indigo-900/50 flex flex-col xl:flex-row xl:items-center justify-between gap-4 cursor-default"
          >
            <div className="flex items-center space-x-3.5 min-w-0">
              <div className={`w-3.5 h-3.5 rounded-full shrink-0 ${isLive ? "bg-emerald-400 motion-safe:animate-pulse shadow-[0_0_10px_#34d399]" : "bg-amber-400"}`} />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-extrabold text-sm sm:text-base text-white tracking-tight">
                    監視対象プロジェクト: <span className="font-mono text-cyan-300">{gcpInfo.projectId}</span>
                  </span>
                  <span className="text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 px-2.5 py-0.5 rounded-full font-mono">
                    Agent Platform
                  </span>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 rounded-full flex items-center gap-1 font-mono">
                    <CheckCircle2 size={11} />
                    <span>{syncMode === "api_live" ? "自動同期稼働中" : "検証済みスナップショット"} ({syncedAt})</span>
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1 font-mono break-words">
                  組織: {gcpInfo.org} ｜ 請求先ID: {gcpInfo.billingAccountId} ｜ データ元: {dataSource}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onMouseEnter={() => playCyberHover()}
                onClick={() => {
                  playCyberClick();
                  fetchLiveData();
                }}
                disabled={isLoading}
                className="px-3.5 py-2 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white flex items-center space-x-1.5 whitespace-nowrap transition-all cursor-pointer active:scale-95 disabled:opacity-50"
                title="最新データを再取得"
              >
                <RefreshCw size={13} className={isLoading ? "motion-safe:animate-spin" : ""} aria-hidden="true" />
                <span>{isLoading ? "更新中..." : "即時再取得"}</span>
              </button>
              <button
                type="button"
                onMouseEnter={() => playCyberHover()}
                onClick={() => {
                  playCyberClick();
                  handleExportCsv();
                }}
                className="px-3.5 py-2 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white flex items-center space-x-1.5 whitespace-nowrap transition-all cursor-pointer active:scale-95"
              >
                <Download size={13} />
                <span>CSV出力</span>
              </button>
              <a
                href="https://console.cloud.google.com/billing"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => playCyberHover()}
                onClick={() => playCyberClick()}
                className="px-4 py-2 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white flex items-center space-x-1.5 whitespace-nowrap transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <span>Cloud Billing コンソール</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </TiltCard>

        {/* データ同期ステータス & 反映トラブルシューティングFAQ */}
        <GeminiStatsSyncStatus
          syncedAt={syncedAt}
          dataSource={dataSource}
          isLive={isLive}
          isLoading={isLoading}
          onRefresh={() => {
            playCyberClick();
            fetchLiveData();
          }}
          projectId={gcpInfo.projectId}
          syncMode={syncMode}
          syncModeLabel={syncModeLabel}
        />

        {/* Google Cloud Billing 実機コンソール確定サマリー (2026/10/05 実機キャプチャ完全一致) */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
          <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-4 sm:p-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-400 font-bold">
                G
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-bold text-sm tracking-tight text-white flex items-center gap-2">
                    Google Cloud Billing 実機コンソール確定データ
                  </h2>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                    実機一致確認済
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-mono">
                  無料トライアルのステータス: ¥{gcpInfo.remainingCreditJpy.toLocaleString()} クレジット、残り {effectiveTrialDaysLeft} 日（2026/12/31 終了）
                </p>
              </div>
            </div>
            <div className="text-right text-[11px] font-mono text-slate-400">
              照合日時: <span className="text-cyan-300 font-bold">2026/11/27 21:38</span>
            </div>
          </div>

          <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
            {/* 左側: 合計費用 (2026/08/30〜2026/11/27 過去90日) */}
            <div className="space-y-4 pr-0 lg:pr-4" onMouseEnter={() => playCyberHover()}>
              <div className="flex items-center justify-between text-xs text-slate-500 font-bold">
                <span className="flex items-center gap-1.5">
                  <TrendingUp size={15} className="text-indigo-600" />
                  合計費用（2026/08/30 〜 2026/11/27）
                </span>
                <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-mono text-[11px]">
                  過去90日
                </span>
              </div>

              <div className="flex items-center justify-between py-2 px-3 bg-slate-50/70 rounded-2xl border border-slate-100">
                <div className="text-center">
                  <span className="text-[11px] text-slate-500 block">費用 (Gross)</span>
                  <span className="text-xl sm:text-2xl font-black font-mono text-slate-800">
                    ¥{(gcpInfo.grossCostJpy / 10000).toFixed(2)}万
                  </span>
                </div>
                <span className="text-xl font-mono text-slate-400">−</span>
                <div className="text-center">
                  <span className="text-[11px] text-slate-500 block">コスト削減</span>
                  <span className="text-xl sm:text-2xl font-black font-mono text-indigo-600">
                    ¥{((gcpInfo.costReductionJpy || gcpInfo.grossCostJpy) / 10000).toFixed(2)}万
                  </span>
                </div>
                <span className="text-xl font-mono text-slate-400">=</span>
                <div className="text-center bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200/80">
                  <span className="text-[11px] text-emerald-700 font-bold block">総費用 (Net)</span>
                  <span className="text-2xl sm:text-3xl font-black font-mono text-emerald-600">
                    ¥{gcpInfo.netCostJpy}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-600 bg-emerald-50/60 p-3 rounded-xl border border-emerald-100">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                <span>
                  <strong>全額トライアルクレジット相殺中:</strong> 社員がAntigravityで開発・推論を実行した全費用は $300 クレジットから自動相殺され、会社の請求費用は <strong>0 円</strong> です。
                </span>
              </div>
            </div>

            {/* 右側: 無料トライアルのクレジット状況 */}
            <div className="space-y-4 pt-6 lg:pt-0 lg:pl-6" onMouseEnter={() => playCyberHover()}>
              <div className="flex items-center justify-between text-xs text-slate-500 font-bold">
                <span className="flex items-center gap-1.5">
                  <CreditCard size={15} className="text-emerald-600" />
                  無料トライアルのクレジット
                </span>
                <span className="bg-emerald-50 text-emerald-700 border border-emerald-200/60 px-2 py-0.5 rounded-md font-mono text-[11px] font-bold">
                  2026年12月31日に終了
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-emerald-50/40 border border-emerald-100 flex flex-col justify-between">
                  <span className="text-xs text-slate-500 font-medium">残りクレジット</span>
                  <div className="mt-1">
                    <span className="text-2xl sm:text-3xl font-black font-mono text-slate-900 tracking-tight">
                      ¥{Math.round(gcpInfo.remainingCreditJpy).toLocaleString()}
                    </span>
                    <span className="text-[11px] text-slate-400 block font-mono">
                      （元の資金: ¥{gcpInfo.totalCreditJpy.toLocaleString()}）
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-indigo-50/40 border border-indigo-100 flex flex-col justify-between">
                  <span className="text-xs text-slate-500 font-medium">残り有効日数</span>
                  <div className="mt-1">
                    <span className="text-2xl sm:text-3xl font-black font-mono text-indigo-900 tracking-tight">
                      {effectiveTrialDaysLeft} <span className="text-sm font-normal text-indigo-700">日</span>
                    </span>
                    <span className="text-[11px] text-slate-400 block font-mono">
                      （総期間: {gcpInfo.trialDaysTotal} 日中）
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-slate-500 leading-relaxed bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                💡 <strong>Google Cloud Billing 公式注記:</strong> 無料トライアル期間中に料金が発生することはありません。無料トライアルが終了すると、トライアル中に作成したすべてのリソースが停止します。有料アカウントにアップグレードしない限り、自動で請求が発生することはありません。
              </p>
            </div>
          </div>
        </div>

        {/* 4大KPIメトリクス */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* ① 300ドル無料クレジット残高 */}
          <TiltCard maxTilt={5} glareOpacity={0.1} className="h-full rounded-2xl">
            <SpotlightCard
              spotlightColor="rgba(16, 185, 129, 0.15)"
              className="bg-white border-slate-200/90 h-full rounded-2xl"
            >
              <div
                onMouseEnter={() => playCyberHover()}
                className="p-5 space-y-3 h-full cursor-default"
              >
                <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <CreditCard size={15} className="text-emerald-600" />
                    無料トライアルクレジット
                  </span>
                  <span className="text-emerald-700 font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/60 text-[11px]">
                    残り {effectiveTrialDaysLeft} 日
                  </span>
                </div>
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl sm:text-3xl font-black text-slate-900 font-mono tracking-tight">
                      <AnimatedCounter value={remainingCreditUsd} decimals={2} prefix="$" />
                    </span>
                    <span className="text-xs text-slate-400 font-mono">
                      / ${gcpInfo.totalCreditUsd}
                    </span>
                  </div>
                  <span className="text-xs text-slate-500 block mt-0.5">
                    約<AnimatedCounter value={gcpInfo.remainingCreditJpy || Math.round(remainingCreditUsd * USD_JPY)} /> 円 残（元: ¥{gcpInfo.totalCreditJpy.toLocaleString()}）
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-emerald-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${100 - creditUsagePercent}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>消化: <AnimatedCounter value={spentCreditUsd} decimals={2} prefix="$" /> ({creditUsagePercent.toFixed(1)}%)</span>
                    <span>残り: {(100 - creditUsagePercent).toFixed(1)}%</span>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </TiltCard>

          {/* ② 今月の累計利用金額 */}
          <TiltCard maxTilt={5} glareOpacity={0.1} className="h-full rounded-2xl">
            <SpotlightCard
              spotlightColor="rgba(99, 102, 241, 0.15)"
              className="bg-white border-slate-200/90 h-full rounded-2xl"
            >
              <div
                onMouseEnter={() => playCyberHover()}
                className="p-5 space-y-3 h-full cursor-default"
              >
                <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <TrendingUp size={15} className="text-indigo-600" />
                    ユーザー別推定利用費用
                  </span>
                  <span className="text-[11px] bg-amber-50 text-amber-800 px-2.5 py-0.5 rounded-full font-bold border border-amber-200/70">
                    概算合計
                  </span>
                </div>
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl sm:text-3xl font-black text-indigo-900 font-mono tracking-tight">
                      <AnimatedCounter value={totalCostUsd} decimals={2} prefix="$" />
                    </span>
                    <span className="text-xs text-slate-400">
                      （約<AnimatedCounter value={Math.round(totalCostUsd * USD_JPY)} />円）
                    </span>
                  </div>
                  <span className="text-xs text-slate-500 block mt-0.5">
                    実課金は上部の Cloud Billing 実績を参照
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-slate-600 font-semibold">
                    <span>月額上限予算 (${gcpInfo.monthlyBudgetUsd} / {(gcpInfo.monthlyBudgetUsd * USD_JPY).toLocaleString()}円)</span>
                    <span className="font-mono text-indigo-700">
                      {budgetUsagePercent.toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        budgetUsagePercent > 80 ? "bg-amber-500" : "bg-indigo-600"
                      }`}
                      style={{ width: `${Math.min(100, budgetUsagePercent)}%` }}
                    />
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </TiltCard>

          {/* ③ アクティブ利用社員数 */}
          <TiltCard maxTilt={5} glareOpacity={0.1} className="h-full rounded-2xl">
            <SpotlightCard
              spotlightColor="rgba(59, 130, 246, 0.15)"
              className="bg-white border-slate-200/90 h-full rounded-2xl"
            >
              <div
                onMouseEnter={() => playCyberHover()}
                className="p-5 space-y-3 h-full cursor-default"
              >
                <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Users size={15} className="text-blue-600" />
                    利用社員アカウント
                  </span>
                  <span className="text-blue-700 font-bold text-xs bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200/60">
                    {activeUserCount} 名 稼働中
                  </span>
                </div>
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl sm:text-3xl font-black text-slate-900 font-mono tracking-tight">
                      <AnimatedCounter value={activeUserCount} />
                      <span className="text-xs font-normal text-slate-400 ml-1">/ {users.length} 名</span>
                    </span>
                  </div>
                  <span className="text-xs text-slate-500 block mt-0.5">
                    招待中 / 待機: {users.length - activeUserCount} 名
                  </span>
                </div>
                <div className="pt-2 flex items-center gap-1.5 text-xs text-slate-600">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                  <span>登録アカウント: {users.length}名</span>
                </div>
              </div>
            </SpotlightCard>
          </TiltCard>

          {/* ④ 総リクエスト・トークン量 */}
          <TiltCard maxTilt={5} glareOpacity={0.1} className="h-full rounded-2xl">
            <SpotlightCard
              spotlightColor="rgba(245, 158, 11, 0.15)"
              className="bg-white border-slate-200/90 h-full rounded-2xl"
            >
              <div
                onMouseEnter={() => playCyberHover()}
                className="p-5 space-y-3 h-full cursor-default"
              >
                <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Zap size={15} className="text-amber-600" />
                    総AIリクエスト数
                  </span>
                  <span className="text-[10px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full font-bold font-mono border border-amber-200/60">
                    API Calls
                  </span>
                </div>
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl sm:text-3xl font-black text-slate-900 font-mono tracking-tight">
                      <AnimatedCounter value={totalRequests} />
                      <span className="text-xs font-normal text-slate-400 ml-1">回</span>
                    </span>
                  </div>
                  <span className="text-xs text-slate-500 block mt-0.5">
                    総消費トークン（概算）: <AnimatedCounter value={totalTokens / 1000000} decimals={2} suffix="M トークン" />
                  </span>
                </div>
                <div className="pt-2 text-xs text-slate-600 flex items-center justify-between">
                  <span>平均単価（概算）</span>
                  <span className="font-mono font-bold text-slate-800">
                    約 {avgCostPerRequestUsd.toFixed(3)} ドル / 回 (約{Math.round(avgCostPerRequestUsd * USD_JPY)}円)
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </TiltCard>
        </div>

        {/* 期間別利用推移チャート */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-indigo-600" aria-hidden="true" />
                <h2 className="font-bold text-slate-900 text-base">
                  日次利用推移（API リクエスト実測 & 推定費用）
                </h2>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Cloud Monitoring 実測の日次 API リクエスト回数（JST 集計）と、回数ベースの概算トークン・費用推移
              </p>
            </div>

            <div role="group" aria-label="集計期間を選択" className="flex items-center space-x-1.5 bg-slate-100 p-1 rounded-xl text-xs font-bold self-start lg:self-auto">
              <button
                type="button"
                aria-pressed={period === "7d"}
                onClick={() => {
                  playCyberClick();
                  setPeriod("7d");
                }}
                onMouseEnter={() => playCyberHover()}
                className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                  period === "7d" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-900"
                }`}
              >
                過去7日
              </button>
              <button
                type="button"
                aria-pressed={period === "14d"}
                onClick={() => {
                  playCyberClick();
                  setPeriod("14d");
                }}
                onMouseEnter={() => playCyberHover()}
                className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                  period === "14d" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-900"
                }`}
              >
                過去14日
              </button>
              <button
                type="button"
                aria-pressed={period === "30d"}
                onClick={() => {
                  playCyberClick();
                  setPeriod("30d");
                }}
                onMouseEnter={() => playCyberHover()}
                className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                  period === "30d" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-900"
                }`}
              >
                過去30日
              </button>
            </div>
          </div>

          {/* バーチャート可視化 */}
          <div className="space-y-2">
            <div className="h-48 w-full flex items-end gap-1 sm:gap-2 pt-6 pb-2 px-2 border-b border-slate-200">
              {filteredDailyData.map((item, idx) => {
                const heightPercent =
                  item.requests === 0
                    ? 4
                    : Math.max(8, Math.round((item.requests / maxDailyRequests) * 100));
                const showDateLabel =
                  filteredDailyData.length <= 14
                    ? true
                    : idx % 5 === 0 || idx === filteredDailyData.length - 1;
                const narrowHideClass =
                  filteredDailyData.length > 7 &&
                  filteredDailyData.length <= 14 &&
                  (filteredDailyData.length - 1 - idx) % 2 === 1
                    ? "hidden lg:inline"
                    : "";
                return (
                  <div
                    key={item.date}
                    title={`${item.date}: ${item.requests.toLocaleString()}回（推定約${Math.round(item.costUsd * USD_JPY).toLocaleString()}円）`}
                    className="flex-1 min-w-0 flex flex-col items-center group relative h-full"
                  >
                    {/* ホバーツールチップ */}
                    <div className="absolute bottom-full mb-2 hidden group-hover:flex flex-col items-center z-20 pointer-events-none">
                      <div className="bg-slate-900 text-white text-[11px] rounded-lg py-1.5 px-2.5 shadow-xl whitespace-nowrap">
                        <span className="font-bold block text-cyan-300">{item.date}</span>
                        <span>リクエスト（実測）: {item.requests.toLocaleString()}回</span>
                        <br />
                        <span>推定トークン（概算）: {(item.tokens / 1000).toLocaleString()}k</span>
                        <br />
                        <span>推定費用（概算）: ${item.costUsd.toFixed(2)} (約{Math.round(item.costUsd * USD_JPY).toLocaleString()}円)</span>
                      </div>
                      <div className="w-2 h-2 bg-slate-900 rotate-45 -mt-1" />
                    </div>

                    {/* バー */}
                    <div className="flex-1 w-full flex items-end min-h-0">
                      <div
                        onMouseEnter={() => playCyberHover()}
                        className={`w-full rounded-t-sm transition-all cursor-pointer ${
                          item.requests === 0
                            ? "bg-slate-200 hover:bg-slate-300"
                            : "bg-gradient-to-t from-indigo-600 to-cyan-400 group-hover:brightness-110"
                        }`}
                        style={{ height: `${heightPercent}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono whitespace-nowrap mt-1.5 h-4 shrink-0 flex items-center justify-center">
                      {showDateLabel ? <span className={narrowHideClass}>{item.date}</span> : null}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-between items-center text-xs text-slate-400 px-2 pt-1 font-mono">
              <span>表示中: 直近 {filteredDailyData.length} 日分</span>
              <span>期間最大: {maxDailyRequests.toLocaleString()}回/日</span>
            </div>
          </div>
        </div>

        {/* AIモデル・SKU別 コスト分析（Google Cloud Billing 確定実績 - TODO-27） */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-600" aria-hidden="true" />
                <h2 className="font-bold text-slate-900 text-base">
                  利用モデル・SKU別 コスト分析（Google Cloud Billing 確定実績）
                </h2>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Vertex AI（Gemini 3.8 Flash / 3.5 Flash Lite）の SKU 別実績（2026/08/30〜2026/11/27 計 ¥56,100 時点の Cloud Billing 確定値）
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-3 py-1 rounded-full self-start lg:self-auto shrink-0 whitespace-nowrap">
              全額無料クレジット枠で相殺中（実質0円）
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* SKU 1: Gemini 3.8 Flash 入力・推論 */}
            <TiltCard maxTilt={5} glareOpacity={0.08} className="h-full rounded-2xl">
              <SpotlightCard
                spotlightColor="rgba(99, 102, 241, 0.15)"
                className="bg-indigo-50/40 border-indigo-100 h-full rounded-2xl"
              >
                <div onMouseEnter={() => playCyberHover()} className="p-4 space-y-2.5 h-full cursor-default">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-indigo-900 flex items-center gap-1.5">
                      <Zap size={14} className="text-indigo-600" />
                      Gemini 3.8 Flash（入力・推論）
                    </span>
                    <span className="text-xs font-mono font-bold text-indigo-700 bg-indigo-100/70 px-2 py-0.5 rounded-md">
                      52.0%
                    </span>
                  </div>
                  <div className="text-lg font-black font-mono text-slate-900">
                    ¥29,148 <span className="text-xs font-normal text-slate-500">($194.32)</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-indigo-600 h-1.5 rounded-full" style={{ width: "52.0%" }} />
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Global Text Input - Predictions（最頻出・高速推論）
                  </p>
                </div>
              </SpotlightCard>
            </TiltCard>

            {/* SKU 2: Gemini 3.8 Flash キャッシュ */}
            <TiltCard maxTilt={5} glareOpacity={0.08} className="h-full rounded-2xl">
              <SpotlightCard
                spotlightColor="rgba(6, 182, 212, 0.15)"
                className="bg-cyan-50/40 border-cyan-100 h-full rounded-2xl"
              >
                <div onMouseEnter={() => playCyberHover()} className="p-4 space-y-2.5 h-full cursor-default">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-cyan-900 flex items-center gap-1.5">
                      <Sparkles size={14} className="text-cyan-600" />
                      Gemini 3.8 Flash（キャッシュ）
                    </span>
                    <span className="text-xs font-mono font-bold text-cyan-700 bg-cyan-100/70 px-2 py-0.5 rounded-md">
                      35.6%
                    </span>
                  </div>
                  <div className="text-lg font-black font-mono text-slate-900">
                    ¥19,988 <span className="text-xs font-normal text-slate-500">($133.25)</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-cyan-500 h-1.5 rounded-full" style={{ width: "35.6%" }} />
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Global Text Input Caching（コンテキストキャッシュ）
                  </p>
                </div>
              </SpotlightCard>
            </TiltCard>

            {/* SKU 3: 出力・画像・Flash Lite 他 */}
            <TiltCard maxTilt={5} glareOpacity={0.08} className="h-full rounded-2xl">
              <SpotlightCard
                spotlightColor="rgba(148, 163, 184, 0.15)"
                className="bg-slate-50/60 border-slate-200 h-full rounded-2xl"
              >
                <div onMouseEnter={() => playCyberHover()} className="p-4 space-y-2.5 h-full cursor-default">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <ShieldCheck size={14} className="text-slate-500" />
                      出力・画像・Flash Lite 他
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-600 bg-slate-200/70 px-2 py-0.5 rounded-md">
                      12.4%
                    </span>
                  </div>
                  <div className="text-lg font-black font-mono text-slate-900">
                    ¥6,964 <span className="text-xs font-normal text-slate-500">($46.43)</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-slate-400 h-1.5 rounded-full" style={{ width: "12.4%" }} />
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Text Output ¥5,378 / Image Input・Caching ¥1,552 / Gemini 3.5 Flash Lite ¥34
                  </p>
                </div>
              </SpotlightCard>
            </TiltCard>
          </div>
        </div>

        {/* ユーザー別利用量ランキング・詳細テーブル */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden space-y-4 p-5 sm:p-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-indigo-600 shrink-0" aria-hidden="true" />
                <h2 className="font-bold text-slate-900 text-base">
                  社内アカウント別利用状況（誰がどれくらい使っているか）
                </h2>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                IAM登録済みアカウントの利用状況。リクエスト回数・主要モデル・最終利用日時は Cloud Logging 監査ログ実測（operation.id 重複排除済み）、トークン・費用は固定係数による概算です（10/05 以前分は導入時参考値を保持）。
              </p>
              <div className="flex flex-wrap items-center gap-3 mt-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-600">
                  <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-[10px]">
                    実測
                  </span>
                  <span>リクエスト回数・主要モデル・最終利用日時（Cloud Logging）</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-600">
                  <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-bold text-[10px]">
                    概算
                  </span>
                  <span>推定消費トークン（4,500/回）・推定利用費用（$0.024/回）※実課金は上部の Cloud Billing 実績を参照</span>
                </span>
              </div>
            </div>

            {/* 検索フィルター */}
            <div className="relative w-full lg:w-60 shrink-0">
              <label htmlFor="gemini-stats-user-search" className="sr-only">
                社員名・メールで検索
              </label>
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="gemini-stats-user-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="社員名・メールで検索..."
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-slate-700 font-bold">
                  <th className="py-2.5 px-2.5 whitespace-nowrap">社員名 / アカウント</th>
                  <th className="py-2.5 px-2 whitespace-nowrap">所属</th>
                  <th className="py-2.5 px-2 text-center whitespace-nowrap">状態</th>
                  <th className="py-2.5 px-2.5 text-right whitespace-nowrap">
                    リクエスト
                    <span className="ml-1 px-1 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-bold">
                      実測
                    </span>
                  </th>
                  <th className="py-2.5 px-2.5 text-right whitespace-nowrap">
                    推定トークン
                    <span className="ml-1 px-1 py-0.5 rounded bg-amber-100 text-amber-800 text-[9px] font-bold">
                      概算
                    </span>
                  </th>
                  <th className="py-2.5 px-2.5 text-right font-mono text-indigo-900 whitespace-nowrap">
                    推定費用
                    <span className="ml-1 px-1 py-0.5 rounded bg-amber-100 text-amber-800 text-[9px] font-bold font-sans">
                      概算
                    </span>
                  </th>
                  <th className="py-2.5 px-2.5 whitespace-nowrap">主要モデル</th>
                  <th className="py-2.5 px-2.5 text-right whitespace-nowrap">
                    最終利用
                    <span className="ml-1 px-1 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-bold">
                      実測
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-2.5 font-semibold text-slate-900">
                      <div>
                        <span className="block text-slate-900 font-bold">{user.name}</span>
                        <span className="block text-[11px] text-slate-400 font-mono break-all max-w-[165px] leading-tight mt-0.5">
                          {user.email}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <span className="text-slate-700">{user.department}</span>
                      <span className="block text-[10px] text-slate-400 max-w-[92px] leading-tight">
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-center whitespace-nowrap">
                      {user.status === "active" ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 whitespace-nowrap">
                          ● 稼働中
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 whitespace-nowrap">
                          ○ 待機中
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-2.5 text-right font-mono font-bold text-slate-800 whitespace-nowrap">
                      {user.requestCount.toLocaleString()} 回
                    </td>
                    <td className="py-3 px-2.5 text-right font-mono text-slate-700 whitespace-nowrap">
                      {user.totalTokens > 0
                        ? `約 ${(user.totalTokens / 1000).toLocaleString()} k`
                        : "0"}
                    </td>
                    <td className="py-3 px-2.5 text-right font-mono font-bold text-indigo-700 whitespace-nowrap">
                      {user.costUsd > 0 ? `約 $${user.costUsd.toFixed(2)}` : "$0.00"}
                      <span className="block text-[10px] font-normal text-slate-400">
                        約{Math.round(user.costUsd * USD_JPY).toLocaleString()}円
                      </span>
                    </td>
                    <td className="py-3 px-2.5 text-slate-700">
                      <span className="inline-block px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-[11px] leading-snug max-w-[130px] break-words">
                        {user.primaryModel}
                      </span>
                    </td>
                    <td className="py-3 px-2.5 text-right text-slate-500 font-mono text-[11px] whitespace-nowrap">
                      {user.lastActive}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* GCPから実データを取得する仕組み・技術解説 & 設定手順 */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
          <h2 className="m-0">
            <button
              type="button"
              aria-expanded={isGcpDocOpen}
              aria-controls="gemini-stats-gcp-doc-panel"
              onClick={() => {
                playCyberClick();
                setIsGcpDocOpen(!isGcpDocOpen);
              }}
              onMouseEnter={() => playCyberHover()}
              className="w-full text-left flex items-center justify-between gap-3 cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="p-2 rounded-xl bg-blue-50 text-blue-600 shrink-0">
                  <Code size={20} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-slate-900 text-base flex flex-wrap items-center gap-2">
                    <span>GCPから実データを自動取得・連携する仕組み（技術仕様）</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 font-mono">
                      ARCHITECTURE
                    </span>
                  </div>
                  <p className="text-xs font-normal text-slate-500 mt-0.5">
                    「誰が」「どれくらい」「クレジット残高」をGCPからリアルタイム同期する方法
                  </p>
                </div>
              </div>
              <span className="text-slate-400 hover:text-slate-600 p-1 shrink-0" aria-hidden="true">
                {isGcpDocOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </span>
            </button>
          </h2>

          {isGcpDocOpen && (
            <div id="gemini-stats-gcp-doc-panel" className="pt-4 border-t border-slate-100 space-y-5 text-xs text-slate-700 leading-relaxed animate-in fade-in duration-200">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                  <h3 className="font-bold text-slate-900 flex items-center gap-1.5 text-sm">
                    <CreditCard size={15} className="text-emerald-600" aria-hidden="true" />
                    ① 無料クレジット残高・費用データの取得
                  </h3>
                  <p>
                    Google Cloud の <strong>Cloud Billing API</strong>（または Billing の BigQuery エクスポート）から取得できます。
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-slate-600">
                    <li>プロジェクト別の月額コストとクレジット控除額（<code>credits.amount</code>）を取得</li>
                    <li>300ドルの無料枠の残り日数と残高を正確にリアルタイム反映</li>
                  </ul>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                  <h3 className="font-bold text-slate-900 flex items-center gap-1.5 text-sm">
                    <Users size={15} className="text-blue-600" aria-hidden="true" />
                    ②「誰が使っているか」社員別データの取得
                  </h3>
                  <p>
                    課金（Billing）には直接個人名は載らないため、<strong>Cloud Logging（Data Access 監査ログ）</strong>を活用します。
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-slate-600">
                    <li>
                      API呼び出しの監査ログ <code>protoPayload.authenticationInfo.principalEmail</code> から利用社員のメールアドレスを特定
                    </li>
                    <li>社員ごとの日別リクエスト回数と消費トークンを集計可能</li>
                  </ul>
                </div>
              </div>

              {/* GAS連携スクリプトの案内 */}
              <div className="bg-slate-900 text-slate-200 rounded-xl p-5 space-y-3 font-mono">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2 gap-2">
                  <span className="text-cyan-300 text-xs font-bold">
                    📄 Google Apps Script (GAS) 連携用集計エンドポイントのサンプル
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white text-[11px] flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                  >
                    {copiedCode ? <Check size={12} className="text-emerald-400" aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
                    <span>{copiedCode ? "コピー完了" : "コードをコピー"}</span>
                  </button>
                </div>
                <pre className="text-[11px] overflow-x-auto text-slate-300 leading-snug">
                  {gasScriptExample}
                </pre>
                <p className="text-[11px] text-slate-400 font-sans border-t border-slate-800 pt-2">
                  ※このGASを社内Google Workspace上で「Webアプリ」として公開すると、認証付きJSON APIとして本ダッシュボードから直接自動同期できるようになります。
                </p>
              </div>

              {/* GitHub Secrets 連携による完全自動リアルタイム同期の手順 */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-900 via-slate-900 to-blue-950 text-white border border-indigo-700/50 space-y-4 shadow-lg">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono mb-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse" />
                      AUTOMATION ACTIVE (TODO-32 COMPLETED)
                    </div>
                    <h3 className="font-bold text-base text-white flex items-center gap-2">
                      <span>⚡ GitHub Secrets 連携による完全自動同期パイプライン（稼働中）</span>
                    </h3>
                    <p className="text-xs text-indigo-200/80 mt-1">
                      管理者アカウント連携（authorized_user / ADC）により GitHub Secrets（GCP_SA_KEY）が登録され、定期ワークフローによる完全自動同期が本番稼働中です。
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-white/5 border border-emerald-500/30 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-cyan-300">
                      <span>STEP 1: 認証情報検出</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-950/80 border border-emerald-700 text-emerald-300">完了済</span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-snug">
                      管理者の Google アカウント（ADC）から安全にOAuth2リフレッシュトークンを取得・接続を確立しました。
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/5 border border-emerald-500/30 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-amber-300">
                      <span>STEP 2: Secrets 登録</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-950/80 border border-emerald-700 text-emerald-300">完了済</span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-snug">
                      GitHubリポジトリの Secrets に <code className="text-amber-300 font-mono font-bold">GCP_SA_KEY</code> として暗号化登録が完了しています。
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/5 border border-emerald-500/40 bg-emerald-950/20 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-emerald-300">
                      <span>STEP 3: 自動同期稼働</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-900 border border-emerald-500 text-emerald-100 font-bold">稼働中</span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-snug">
                      定期ワークフロー（毎日 9:00 / 18:00 JST）が自動でログをクエリし、ダッシュボードの利用数やクレジット残高を完全自動更新します。
                    </p>
                  </div>
                </div>

                {/* 自動セットアップコマンドボックス */}
                <div className="bg-black/60 rounded-xl p-3.5 border border-white/10 space-y-2 font-mono text-[11px]">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-slate-300 font-bold flex items-center gap-1.5">
                      💻 一括自動セットアップ（管理者用コマンド）:
                    </span>
                  </div>
                  <pre className="text-emerald-400 overflow-x-auto whitespace-pre-wrap select-all py-1">
# 推奨: npm 経由で実行（クロスプラットフォーム）
npm run setup:gcp

# または PowerShell スクリプト直接実行
powershell -ExecutionPolicy Bypass -File ./scripts/setup-gcp-sa.ps1
                  </pre>
                  <p className="text-[10px] text-slate-400 font-sans border-t border-white/10 pt-1.5">
                    ※ サービスアカウントの作成・最小権限（Logging閲覧者）付与・GitHub Secrets 登録・一時キーの安全削除まで一括で自動実行されます。
                  </p>
                </div>

                {/* BigQuery 課金エクスポート連携（TODO-33: 1円単位の完全自動同期） */}
                <div className="p-4 rounded-xl bg-purple-950/40 border border-purple-500/30 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-purple-200 flex items-center gap-1.5">
                      <Database size={14} className="text-purple-400" />
                      BigQuery 課金エクスポート連携（1円単位・クレジット残高の完全自動同期）
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-900/80 border border-purple-600 text-purple-200 font-bold">
                      データセット作成済 ✅
                    </span>
                  </div>
                  <p className="text-[11px] text-purple-100/90 leading-relaxed">
                    Google Cloud Billing REST API は無料クレジット残高を直接返さない仕様のため、Google Cloud 公式推奨の「課金データのエクスポート」を有効化することで、毎日のクレジット残高・相殺額・SKU別コストが 1 円単位で完全自動蓄積・同期されます。
                  </p>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 text-xs">
                    <div className="bg-black/40 p-2.5 rounded-lg border border-purple-500/20 font-mono text-[11px]">
                      <div className="text-purple-300 font-bold text-[10px] mb-1">BigQuery 保存先（作成済）:</div>
                      <div className="text-purple-100 select-all">mighty-link-ai-connect-xxxxxx:gcp_billing_export</div>
                    </div>
                    <div className="bg-black/40 p-2.5 rounded-lg border border-purple-500/20 flex flex-col justify-center">
                      <a
                        href="https://console.cloud.google.com/billing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-colors"
                      >
                        <span>課金データのエクスポート設定を開く</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                  <div className="text-[10px] text-purple-200/80 leading-normal border-t border-purple-500/20 pt-2">
                    💡 <strong>設定手順:</strong> 上記リンクから「標準の使用料金」の【エクスポートを設定】を押し、プロジェクト <code className="text-purple-300 font-mono">mighty-link-ai-connect-xxxxxx</code> とデータセット <code className="text-purple-300 font-mono">gcp_billing_export</code> を選んで【保存】するだけで、数時間後に自動同期がスタートします。
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
