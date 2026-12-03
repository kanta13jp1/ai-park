"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import Link from "next/link";
import {
  Sparkles,
  Layers,
  Terminal,
  ShieldCheck,
  Search,
  Copy,
  Check,
  ExternalLink,
  ArrowRight,
  Compass,
  Zap,
  CheckCircle2,
  Lightbulb,
  Wrench,
  TableProperties,
  Keyboard,
  FileCode2,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Code2,
  LayoutDashboard,
  Wallet,
  X,
  Smartphone,
  History,
} from "lucide-react";
import HeroBanner from "@/components/HeroBanner";
import UnderConstructionAlert from "@/components/UnderConstructionAlert";
import SpotlightCard from "@/components/SpotlightCard";
import TiltCard from "@/components/TiltCard";
import InlineCodeText from "@/components/antigravity/InlineCodeText";
import { playCyberClick, playCyberHover, playCyberSuccess } from "@/lib/sound";
import {
  androidEntryPoints,
  androidVersions,
  androidProgramPlans,
  distributionComparison,
  androidFeatures,
  practicalExamples,
  androidProcedures,
  androidChecklists,
  androidFaqs,
  officialDocLinks,
  type FeatureCategory,
  type ExampleCategory,
  type EntryPointId,
} from "@/data/android-info";

type TabId = "overview" | "features" | "examples" | "reference";

const FEATURE_CATEGORIES: FeatureCategory[] = [
  "すべて",
  "導入・開発環境",
  "フレームワーク・機能連携",
  "配布・審査・運用",
  "設計・プライバシー・セキュリティ",
];

const EXAMPLE_CATEGORIES: ExampleCategory[] = [
  "すべて",
  "申請・公開",
  "テスト・配布",
  "運用・更新",
  "審査・プライバシー",
];

const ENTRY_ICONS: Record<EntryPointId, typeof Code2> = {
  studio: Code2,
  kotlin: Terminal,
  compose: Layers,
  console: LayoutDashboard,
  aosp: FileCode2,
};

const ENTRY_COLORS: Record<EntryPointId, string> = {
  studio: "bg-green-50 text-green-700 border-green-200",
  kotlin: "bg-violet-50 text-violet-700 border-violet-200",
  compose: "bg-teal-50 text-teal-700 border-teal-200",
  console: "bg-emerald-50 text-emerald-700 border-emerald-200",
  aosp: "bg-lime-50 text-lime-700 border-lime-200",
};

export default function AndroidInfoPage() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [featureCategory, setFeatureCategory] = useState<FeatureCategory>("すべて");
  const [exampleCategory, setExampleCategory] = useState<ExampleCategory>("すべて");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copyAnnouncement, setCopyAnnouncement] = useState("");
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(androidFaqs[0]?.id ?? null);

  useEffect(() => {
    queueMicrotask(() => {
      if (typeof window === "undefined") return;
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get("tab");
      if (
        tabParam === "overview" ||
        tabParam === "features" ||
        tabParam === "examples" ||
        tabParam === "reference"
      ) {
        setActiveTab(tabParam);
      }
    });
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredFeatures = useMemo(() => {
    return androidFeatures.filter((item) => {
      const matchCat = featureCategory === "すべて" || item.category === featureCategory;
      if (!matchCat) return false;
      if (!normalizedQuery) return true;
      const target = [
        item.name,
        item.summary,
        item.practicalTip,
        item.shortcutOrSyntax ?? "",
        ...item.details,
      ]
        .join(" ")
        .toLowerCase();
      return target.includes(normalizedQuery);
    });
  }, [featureCategory, normalizedQuery]);

  const filteredExamples = useMemo(() => {
    return practicalExamples.filter((item) => {
      const matchCat = exampleCategory === "すべて" || item.category === exampleCategory;
      if (!matchCat) return false;
      if (!normalizedQuery) return true;
      const target = [
        item.title,
        item.scene,
        item.prompt,
        ...item.usedFeatures,
        ...item.workflowSteps,
        ...item.checkPoints,
      ]
        .join(" ")
        .toLowerCase();
      return target.includes(normalizedQuery);
    });
  }, [exampleCategory, normalizedQuery]);

  const filteredProcedures = useMemo(() => {
    if (!normalizedQuery) return androidProcedures;
    return androidProcedures.filter((item) =>
      [item.surface, item.keysOrCommand, item.action, item.notes]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredChecklists = useMemo(() => {
    if (!normalizedQuery) return androidChecklists;
    return androidChecklists.filter((item) =>
      [item.title, item.filePath, item.description, item.code]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredFaqs = useMemo(() => {
    if (!normalizedQuery) return androidFaqs;
    return androidFaqs.filter((item) =>
      [item.category, item.question, item.answer]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard
      ?.writeText(text)
      .then(() => {
        playCyberSuccess();
        setCopiedId(id);
        setCopyAnnouncement("クリップボードにコピーしました。");
        if (copyTimeoutRef.current) {
          clearTimeout(copyTimeoutRef.current);
        }
        copyTimeoutRef.current = setTimeout(() => {
          setCopiedId((prev) => (prev === id ? null : prev));
          setCopyAnnouncement("");
        }, 2000);
      })
      .catch(() => {});
  };

  const syncUrlParams = (nextTab: TabId) => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (nextTab === "overview") {
      url.searchParams.delete("tab");
    } else {
      url.searchParams.set("tab", nextTab);
    }
    window.history.replaceState(null, "", url.toString());
  };

  const selectTab = (nextTab: TabId, shouldScrollToTabs = false) => {
    setActiveTab(nextTab);
    syncUrlParams(nextTab);
    if (shouldScrollToTabs && typeof window !== "undefined") {
      const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("android-tablist-container")?.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  const tabOrder: TabId[] = ["overview", "features", "examples", "reference"];
  const handleTabKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabOrder.length;
    else if (e.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabOrder.length) % tabOrder.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = tabOrder.length - 1;
    if (nextIndex === null) return;
    e.preventDefault();
    const nextTab = tabOrder[nextIndex];
    playCyberClick();
    selectTab(nextTab);
    document.getElementById(`android-tab-${nextTab}`)?.focus();
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-50/70 min-h-screen">
      <HeroBanner
        title="Android 情報局"
        subtitle="Google の Android アプリ開発（Android Studio・Kotlin / Jetpack Compose・Google Play Console・ターゲット API 要件と配布）の公式仕様に基づく技術解説と実務ガイド"
      />

      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <p className="sr-only" role="status" aria-live="polite">
          {copyAnnouncement}
        </p>

        {/* 一部工事中の誠実な注記（社内お知らせ・社内FAQは準備中） */}
        <UnderConstructionAlert
          title="🚧 一部工事中（技術解説・実務の流れを公開中）"
          statusType="construction"
          message="Google 公式ドキュメントに基づく Android 開発の技術解説・バージョンと API レベル・登録料と手数料・実務の流れを公開しています。社内向けのお知らせ・社内固有の FAQ は現在準備中です。"
          prepDetails="社内向けお知らせ・社内での開発ルール案内を順次追加予定"
          releaseDate="未定"
        />

        {/* クイック誘導・関連導線バナー */}
        <TiltCard maxTilt={2.5} glareOpacity={0.05} className="rounded-3xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-green-950 to-slate-900 border border-green-700/50 p-6 sm:p-7 text-white shadow-xl">
            <div className="absolute top-0 right-10 w-72 h-72 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-green-400/20 text-green-300 border border-green-400/30 tracking-wider">
                    ANDROID DEVELOPER KNOWLEDGE HUB
                  </span>
                  <span className="text-xs text-green-200">
                    公式仕様に基づく技術解説 &amp; 実務の流れ
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black tracking-tight">
                  Android アプリの開発から Google Play 公開までを公式仕様で整理する
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Android Studio・Kotlin / Jetpack Compose といった開発の入口から、Google Play Console での公開・テスト配布、ターゲット API 要件やデータ セーフティ申告まで、Google 公式ドキュメントに基づく全体像と実務での進め方をまとめています。
                </p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  バージョン・料金・要件などの変わりやすい情報は、確認日時点の公式ページ表記に基づきます。最新は各公式ページでご確認ください。
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    playCyberClick();
                    selectTab("features", true);
                  }}
                  onMouseEnter={() => playCyberHover()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-green-500 hover:bg-green-400 text-xs font-black text-slate-950 shadow-md transition-all cursor-pointer"
                >
                  <Wrench size={14} aria-hidden="true" />
                  <span>技術解説を見る</span>
                </button>
                <Link
                  href="/ios-info"
                  onClick={() => playCyberClick()}
                  onMouseEnter={() => playCyberHover()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-white transition-all"
                >
                  <Sparkles size={14} className="text-green-300" />
                  <span>iOS情報局</span>
                </Link>
                <Link
                  href="/codex-info"
                  onClick={() => playCyberClick()}
                  onMouseEnter={() => playCyberHover()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-xs font-bold text-white shadow-md transition-all"
                >
                  <Terminal size={14} />
                  <span>Codex情報局（OpenAI）</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </TiltCard>

        {/* タブ切り替え + 検索バー */}
        <div
          id="android-tablist-container"
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-white border border-slate-200/90 rounded-2xl p-3 shadow-xs"
        >
          <div role="tablist" aria-label="Android 情報局のセクション切替" className="flex flex-wrap gap-2">
            {(
              [
                { id: "overview", label: "概要・入口", icon: Compass },
                { id: "features", label: `技術解説 (${androidFeatures.length})`, icon: Wrench },
                { id: "examples", label: `実務の流れ (${practicalExamples.length})`, icon: Zap },
                { id: "reference", label: "リファレンス・FAQ", icon: HelpCircle },
              ] as const
            ).map((tab, idx) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`android-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`android-panel-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  onClick={() => {
                    playCyberClick();
                    selectTab(tab.id);
                  }}
                  onMouseEnter={() => playCyberHover()}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? "bg-slate-900 text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900"
                  }`}
                >
                  <Icon size={15} className={`shrink-0 ${isActive ? "text-green-300" : "text-slate-500"}`} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {activeTab !== "overview" && (
            <div className="relative w-full lg:w-64 shrink-0">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                aria-label="キーワードで絞り込み"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="キーワードで絞り込み..."
                className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="検索をクリア"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* タブ 1: 概要・入口 */}
        {activeTab === "overview" && (
          <div id="android-panel-overview" role="tabpanel" aria-labelledby="android-tab-overview" tabIndex={0} className="space-y-8">
            {/* 開発の入口・主要ツール */}
            <section className="space-y-4">
              <div>
                <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <Layers size={19} className="text-green-600" />
                  <span>Android 開発の入口・主要ツール</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  開発環境、公式言語、UI ツールキット、配布管理コンソール、プラットフォーム ソースという 5 つの入口が Android アプリ開発の全体を支えます。どれも Google 公式のツール・サービスです。
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {androidEntryPoints.map((entry) => {
                  const Icon = ENTRY_ICONS[entry.id];
                  return (
                    <SpotlightCard
                      key={entry.id}
                      spotlightColor="rgba(34, 197, 94, 0.12)"
                      className="bg-white border-slate-200/90 rounded-2xl p-5 flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-slate-900 text-green-300 flex items-center justify-center shrink-0">
                              <Icon size={20} />
                            </div>
                            <div>
                              <h4 className="text-base font-black text-slate-900">{entry.name}</h4>
                              <p className="text-xs font-semibold text-slate-500">{entry.tagline}</p>
                            </div>
                          </div>
                          <span
                            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border shrink-0 ${ENTRY_COLORS[entry.id]}`}
                          >
                            {entry.badge}
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          <InlineCodeText text={entry.description} />
                        </p>

                        <ul className="space-y-1.5 pt-1">
                          {entry.highlights.map((hl) => (
                            <li key={hl} className="flex items-start gap-2 text-xs text-slate-700">
                              <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                              <span>
                                <InlineCodeText text={hl} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                        <span className="text-slate-500 font-medium">
                          <strong className="text-slate-700">向いている用途:</strong> {entry.recommendedFor}
                        </span>
                        <a
                          href={entry.docUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-green-600 hover:text-green-700 font-bold shrink-0"
                        >
                          <span>公式ページ</span>
                          <ExternalLink size={12} />
                        </a>
                      </div>
                    </SpotlightCard>
                  );
                })}
              </div>
            </section>

            {/* Android バージョン・API レベル表 */}
            <section className="space-y-4">
              <div>
                <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <Smartphone size={19} className="text-green-600" />
                  <span>Android のバージョンと API レベル</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Google 公式のターゲット API レベル要件ページと Play Console ヘルプに基づく、バージョンと API レベルの対応です（2026年12月3日確認）。提出要件の判断は要件ページが正本です。
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left border-collapse">
                    <caption className="sr-only">Android バージョンと API レベル表</caption>
                    <thead>
                      <tr className="bg-slate-900 text-slate-200 text-xs">
                        <th scope="col" className="py-3 px-4 font-bold whitespace-nowrap">バージョン</th>
                        <th scope="col" className="py-3 px-4 font-bold whitespace-nowrap">API レベル</th>
                        <th scope="col" className="py-3 px-4 font-bold whitespace-nowrap">位置づけ</th>
                        <th scope="col" className="py-3 px-4 font-bold whitespace-nowrap">備考</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                      {androidVersions.map((rel) => (
                        <tr key={rel.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">
                            {rel.name}
                          </td>
                          <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">{rel.apiLevel}</td>
                          <td className="py-3.5 px-4 text-slate-600">{rel.positioning}</td>
                          <td className="py-3.5 px-4 text-slate-700">{rel.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="text-xs text-slate-500">
                出どころ: ターゲット API レベル要件（Android Developers）と Play Console ヘルプ。要件は毎年見直されるため、最新は公式ページでご確認ください。
              </p>
            </section>

            {/* 開発者登録・手数料 */}
            <section className="space-y-4">
              <div>
                <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <Wallet size={19} className="text-green-600" />
                  <span>開発者登録・手数料</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Google Play での配布には開発者アカウントの登録（$25・一度のみ）が必要です。販売時のサービス手数料は収益額に応じて 15% / 30%、自動更新サブスクリプションは 15% と公式ヘルプに記載されています。
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {androidProgramPlans.map((plan) => (
                  <div
                    key={plan.id}
                    className="bg-white border border-slate-200/90 rounded-2xl p-5 flex flex-col justify-between space-y-3 shadow-xs"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-base font-black text-slate-900">{plan.name}</h4>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-200 shrink-0">
                          {plan.audience}
                        </span>
                      </div>
                      <p className="text-sm font-black text-green-700">{plan.price}</p>
                      <ul className="space-y-1.5 pt-1">
                        {plan.highlights.map((hl) => (
                          <li key={hl} className="flex items-start gap-2 text-xs text-slate-700">
                            <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                            <span>
                              <InlineCodeText text={hl} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-3 border-t border-slate-100 text-xs">
                      <a
                        href={plan.docUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-green-600 hover:text-green-700 font-bold"
                      >
                        <span>公式ヘルプページ</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500">
                出どころ: Play Console ヘルプ（登録料・サービス手数料の各ページ。料金・条件は変更される場合があるため、最新は公式ページでご確認ください）。
              </p>
            </section>

            {/* 配布方法の使い分け早見表 */}
            <section className="space-y-4">
              <div>
                <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <TableProperties size={19} className="text-cyan-600" />
                  <span>配布方法の使い分け早見表</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  届けたい相手に合わせて配布方法を選ぶと、テストと公開の手戻りを減らせます。
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left border-collapse">
                    <caption className="sr-only">配布方法の使い分け早見表</caption>
                    <thead>
                      <tr className="bg-slate-900 text-slate-200 text-xs">
                        <th scope="col" className="py-3 px-4 font-bold whitespace-nowrap">配布方法</th>
                        <th scope="col" className="py-3 px-4 font-bold whitespace-nowrap">入口</th>
                        <th scope="col" className="py-3 px-4 font-bold whitespace-nowrap">対象スコープ</th>
                        <th scope="col" className="py-3 px-4 font-bold whitespace-nowrap">最適なユースケース</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                      {distributionComparison.map((row) => (
                        <tr key={row.surface} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">
                            {row.surface}
                          </td>
                          <td className="py-3.5 px-4 text-slate-600">{row.entryPoint}</td>
                          <td className="py-3.5 px-4 text-slate-600">{row.scope}</td>
                          <td className="py-3.5 px-4 text-slate-700">{row.bestUseCase}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* 次に見るアクション */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => {
                  playCyberClick();
                  selectTab("features", true);
                }}
                className="text-left p-5 rounded-2xl bg-white border border-slate-200 hover:border-green-300 hover:shadow-md transition-all flex items-center justify-between gap-4 cursor-pointer group"
              >
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-green-600">NEXT STEP 1</span>
                  <h4 className="text-base font-black text-slate-900">
                    技術解説カタログ（{androidFeatures.length} 項目）
                  </h4>
                  <p className="text-xs text-slate-600">
                    Android Studio・Kotlin / Compose・フレームワーク・署名と配布・ターゲット API 要件・プライバシーまで、公式ドキュメントの歩き方を解説
                  </p>
                </div>
                <ArrowRight
                  size={18}
                  className="text-slate-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all shrink-0"
                />
              </button>

              <button
                type="button"
                onClick={() => {
                  playCyberClick();
                  selectTab("examples", true);
                }}
                className="text-left p-5 rounded-2xl bg-white border border-slate-200 hover:border-cyan-300 hover:shadow-md transition-all flex items-center justify-between gap-4 cursor-pointer group"
              >
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-cyan-600">NEXT STEP 2</span>
                  <h4 className="text-base font-black text-slate-900">
                    実務の流れ（{practicalExamples.length} 件）
                  </h4>
                  <p className="text-xs text-slate-600">
                    初回公開・テスト トラック・ターゲット API 移行・アップデート・データ セーフティ申告の進め方を手順で整理
                  </p>
                </div>
                <ArrowRight
                  size={18}
                  className="text-slate-400 group-hover:text-cyan-600 group-hover:translate-x-1 transition-all shrink-0"
                />
              </button>

              <button
                type="button"
                onClick={() => {
                  playCyberClick();
                  selectTab("reference", true);
                }}
                className="text-left p-5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all flex items-center justify-between gap-4 cursor-pointer group"
              >
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-emerald-600">NEXT STEP 3</span>
                  <h4 className="text-base font-black text-slate-900">
                    リファレンス・FAQ を見る
                  </h4>
                  <p className="text-xs text-slate-600">
                    手続き早見表・チェックリスト・よくある質問（{androidFaqs.length} 問）
                  </p>
                </div>
                <ArrowRight
                  size={18}
                  className="text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all shrink-0"
                />
              </button>
            </section>
          </div>
        )}

        {/* タブ 2: 技術解説カタログ */}
        {activeTab === "features" && (
          <div id="android-panel-features" role="tabpanel" aria-labelledby="android-tab-features" tabIndex={0} className="space-y-6">
            <div role="group" aria-label="技術カテゴリ絞り込み" className="flex flex-wrap gap-2">
              {FEATURE_CATEGORIES.map((cat) => {
                const active = featureCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      playCyberClick();
                      setFeatureCategory(cat);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                      active
                        ? "bg-green-600 text-white border-green-600 shadow-xs"
                        : "bg-white text-slate-600 border-slate-200 hover:border-green-300 hover:text-green-700"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {filteredFeatures.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-3">
                <p className="text-sm text-slate-500">
                  条件に一致する技術解説が見つかりませんでした。検索条件をリセットしてお試しください。
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFeatureCategory("すべて");
                    setSearchQuery("");
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-bold text-white transition-colors cursor-pointer"
                >
                  条件をリセット
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {filteredFeatures.map((feat) => (
                  <SpotlightCard
                    key={feat.id}
                    spotlightColor="rgba(34, 197, 94, 0.1)"
                    className="bg-white border-slate-200/90 rounded-2xl p-5 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-200">
                          {feat.category}
                        </span>
                        <a
                          href={feat.docUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-green-600 transition-colors"
                        >
                          <span>公式Doc</span>
                          <ExternalLink size={12} />
                        </a>
                      </div>

                      <div>
                        <h3 className="text-base font-black text-slate-900">{feat.name}</h3>
                        {feat.shortcutOrSyntax && (
                          <p className="mt-1 text-xs font-mono text-green-700 bg-green-50/70 border border-green-200/70 rounded-lg px-2.5 py-1 inline-block">
                            {feat.shortcutOrSyntax}
                          </p>
                        )}
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        <InlineCodeText text={feat.summary} />
                      </p>

                      <ul className="space-y-1.5 pt-1">
                        {feat.details.map((detail) => (
                          <li key={detail} className="flex items-start gap-2 text-xs text-slate-700">
                            <CheckCircle2 size={14} className="text-green-500 shrink-0 mt-0.5" />
                            <span>
                              <InlineCodeText text={detail} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl bg-amber-50/80 border border-amber-200/80 p-3 flex items-start gap-2.5 text-xs text-amber-950">
                      <Lightbulb size={15} className="text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold">実務のコツ: </span>
                        <span>
                          <InlineCodeText
                            text={feat.practicalTip}
                            codeClassName="font-mono text-[0.9em] bg-amber-100/80 text-amber-950 px-1 py-0.5 rounded break-words"
                          />
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            )}
          </div>
        )}

        {/* タブ 3: 実務の流れ */}
        {activeTab === "examples" && (
          <div id="android-panel-examples" role="tabpanel" aria-labelledby="android-tab-examples" tabIndex={0} className="space-y-6">
            <div role="group" aria-label="実務カテゴリ絞り込み" className="flex flex-wrap gap-2">
              {EXAMPLE_CATEGORIES.map((cat) => {
                const active = exampleCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      playCyberClick();
                      setExampleCategory(cat);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                      active
                        ? "bg-cyan-600 text-white border-cyan-600 shadow-xs"
                        : "bg-white text-slate-600 border-slate-200 hover:border-cyan-300 hover:text-cyan-700"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {filteredExamples.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-3">
                <p className="text-sm text-slate-500">
                  条件に一致する実務の流れが見つかりませんでした。検索条件をリセットしてお試しください。
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setExampleCategory("すべて");
                    setSearchQuery("");
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-bold text-white transition-colors cursor-pointer"
                >
                  条件をリセット
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredExamples.map((ex, idx) => (
                  <div
                    key={ex.id}
                    className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4"
                  >
                    <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-slate-900 text-green-300">
                            CASE {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-cyan-50 text-cyan-700 border border-cyan-200">
                            {ex.category}
                          </span>
                        </div>
                        <h3 className="text-base sm:text-lg font-black text-slate-900">
                          {ex.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600">{ex.scene}</p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 shrink-0">
                        {ex.usedFeatures.map((uf) => (
                          <span
                            key={uf}
                            className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200"
                          >
                            {uf}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* コピー可能な手順メモ */}
                    <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono font-bold text-slate-400">
                          実行の入口メモ
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(ex.id, ex.prompt)}
                          onMouseEnter={() => playCyberHover()}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-slate-200 transition-all cursor-pointer"
                        >
                          {copiedId === ex.id ? (
                            <>
                              <Check size={13} className="text-emerald-400" />
                              <span className="text-emerald-300">コピー済み</span>
                            </>
                          ) : (
                            <>
                              <Copy size={13} />
                              <span>コピー</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="text-xs text-green-200 font-mono whitespace-pre-wrap leading-relaxed overflow-x-auto">
                        {ex.prompt}
                      </pre>
                    </div>

                    {/* 実行フロー & 確認ポイント */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                      <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 space-y-2">
                        <h4 className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                          <Zap size={14} className="text-green-600" />
                          <span>実行の流れ</span>
                        </h4>
                        <ol className="space-y-1.5 text-xs text-slate-700 list-decimal list-inside">
                          {ex.workflowSteps.map((step) => (
                            <li key={step} className="leading-relaxed">
                              <InlineCodeText text={step} />
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div className="rounded-xl bg-emerald-50/50 border border-emerald-200/70 p-4 space-y-2">
                        <h4 className="text-xs font-black text-emerald-900 flex items-center gap-1.5">
                          <ShieldCheck size={14} className="text-emerald-600" />
                          <span>確認ポイント（品質・安全）</span>
                        </h4>
                        <ul className="space-y-1.5 text-xs text-emerald-950">
                          {ex.checkPoints.map((cp) => (
                            <li key={cp} className="flex items-start gap-1.5 leading-relaxed">
                              <CheckCircle2 size={13} className="text-emerald-600 shrink-0 mt-0.5" />
                              <span>
                                <InlineCodeText text={cp} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* タブ 4: リファレンス・FAQ */}
        {activeTab === "reference" && (
          <div id="android-panel-reference" role="tabpanel" aria-labelledby="android-tab-reference" tabIndex={0} className="space-y-8">
            {filteredProcedures.length === 0 &&
              filteredChecklists.length === 0 &&
              filteredFaqs.length === 0 && (
                <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-3">
                  <p className="text-sm text-slate-500">
                    条件に一致するリファレンス・FAQ が見つかりませんでした。検索条件をリセットしてお試しください。
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-bold text-white transition-colors cursor-pointer"
                  >
                    検索をリセット
                  </button>
                </div>
              )}

            {/* 手続き早見表 */}
            {filteredProcedures.length > 0 && (
              <section className="space-y-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <Keyboard size={19} className="text-green-600" aria-hidden="true" />
                    <span>手続き早見表</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    登録・署名・提出・申告など、Android アプリの公開と運用で繰り返し行う手続きの入口をまとめました。詳細な手順は各公式ドキュメントとヘルプで確認できます。
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[640px] text-left border-collapse">
                      <caption className="sr-only">手続き早見表</caption>
                      <thead>
                        <tr className="bg-slate-900 text-slate-200 text-xs">
                          <th scope="col" className="py-3 px-4 font-bold whitespace-nowrap">入口</th>
                          <th scope="col" className="py-3 px-4 font-bold whitespace-nowrap">手続き</th>
                          <th scope="col" className="py-3 px-4 font-bold whitespace-nowrap">内容</th>
                          <th scope="col" className="py-3 px-4 font-bold whitespace-nowrap">補足</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                        {filteredProcedures.map((item) => (
                          <tr key={`${item.surface}-${item.keysOrCommand}`} className="hover:bg-slate-50/80">
                            <td className="py-3 px-4 font-bold text-slate-700 whitespace-nowrap">
                              <span className="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-[11px]">
                                {item.surface}
                              </span>
                            </td>
                            <td className="py-3 px-4 font-bold text-green-700 whitespace-nowrap">
                              {item.keysOrCommand}
                            </td>
                            <td className="py-3 px-4 font-semibold text-slate-900">{item.action}</td>
                            <td className="py-3 px-4 text-slate-600 text-xs">
                              <InlineCodeText text={item.notes} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            )}

            {/* チェックリスト・テンプレート */}
            {filteredChecklists.length > 0 && (
              <section className="space-y-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <FileCode2 size={19} className="text-cyan-600" />
                    <span>チェックリスト・テンプレート</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    申請・配布・申告の前に抜け漏れを確認するための汎用チェックリストです。対象アプリの実情に合わせて項目を調整して使ってください。
                  </p>
                </div>

                <div className="space-y-4">
                  {filteredChecklists.map((tmpl) => (
                    <div
                      key={tmpl.id}
                      className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <h4 className="text-sm sm:text-base font-black text-slate-900">{tmpl.title}</h4>
                          <p className="text-xs font-mono text-green-600 mt-0.5">{tmpl.filePath}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(tmpl.id, tmpl.code)}
                          onMouseEnter={() => playCyberHover()}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-bold text-white transition-all cursor-pointer self-start sm:self-auto"
                        >
                          {copiedId === tmpl.id ? (
                            <>
                              <Check size={13} className="text-emerald-400" />
                              <span className="text-emerald-300">コピー済み</span>
                            </>
                          ) : (
                            <>
                              <Copy size={13} />
                              <span>チェックリストをコピー</span>
                            </>
                          )}
                        </button>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600">{tmpl.description}</p>
                      <pre className="rounded-xl bg-slate-950 border border-slate-800 p-4 text-xs text-green-200 font-mono whitespace-pre-wrap overflow-x-auto leading-relaxed">
                        {tmpl.code}
                      </pre>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* よくある質問（FAQ） */}
            {filteredFaqs.length > 0 && (
              <section className="space-y-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <HelpCircle size={19} className="text-emerald-600" />
                    <span>よくある質問（公式仕様ベース FAQ）</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    登録・料金・配布方法・審査とプライバシーなど、よくある疑問を公式ドキュメントに基づいてまとめています。
                  </p>
                </div>

                <div className="space-y-3">
                  {filteredFaqs.map((faq) => {
                    const isOpen = openFaqId === faq.id;
                    return (
                      <div
                        key={faq.id}
                        className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs"
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`android-faq-panel-${faq.id}`}
                          onClick={() => {
                            playCyberClick();
                            setOpenFaqId(isOpen ? null : faq.id);
                          }}
                          className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50/80 transition-colors cursor-pointer"
                        >
                          <span className="flex flex-wrap items-center gap-2.5">
                            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                              {faq.category}
                            </span>
                            <span className="text-xs sm:text-sm font-black text-slate-900">
                              Q. {faq.question}
                            </span>
                          </span>
                          {isOpen ? (
                            <ChevronUp size={18} className="text-slate-400 shrink-0" aria-hidden="true" />
                          ) : (
                            <ChevronDown size={18} className="text-slate-400 shrink-0" aria-hidden="true" />
                          )}
                        </button>
                        {isOpen && (
                          <div
                            id={`android-faq-panel-${faq.id}`}
                            className="px-5 pb-4 pt-1 border-t border-slate-100 text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50/40"
                          >
                            <InlineCodeText text={faq.answer} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        )}

        {/* 公式ドキュメント・関連ハブリンク */}
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-sm sm:text-base font-black text-slate-900">
                Google 公式ドキュメント・関連ページ
              </h3>
              <p className="text-xs text-slate-500">
                最新の仕様変更・詳細オプションは公式リファレンスもあわせてご確認ください。
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/ios-info"
                className="text-xs font-bold text-blue-700 hover:text-blue-800 px-3 py-1.5 rounded-lg bg-blue-50 border border-blue-200"
              >
                iOS情報局
              </Link>
              <Link
                href="/antigravity-info"
                className="text-xs font-bold text-indigo-700 hover:text-indigo-800 px-3 py-1.5 rounded-lg bg-indigo-50 border border-indigo-200"
              >
                Antigravity情報局
              </Link>
              <Link
                href="/claude-code-info"
                className="text-xs font-bold text-orange-600 hover:text-orange-700 px-3 py-1.5 rounded-lg bg-orange-50 border border-orange-200"
              >
                Claude Code情報局
              </Link>
              <Link
                href="/codex-info"
                className="text-xs font-bold text-teal-700 hover:text-teal-800 px-3 py-1.5 rounded-lg bg-teal-50 border border-teal-200"
              >
                Codex情報局
              </Link>
              <Link
                href="/muse-info"
                className="text-xs font-bold text-violet-700 hover:text-violet-800 px-3 py-1.5 rounded-lg bg-violet-50 border border-violet-200"
              >
                Muse情報局
              </Link>
              <Link
                href="/shikaku-info"
                className="text-xs font-bold text-slate-700 hover:text-slate-900 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200"
              >
                資格情報局
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {officialDocLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors"
              >
                <span>{link.label}</span>
                <ExternalLink size={11} className="text-slate-400" />
              </a>
            ))}
          </div>

          <p className="text-xs text-slate-400 flex items-center gap-1.5">
            <History size={12} aria-hidden="true" />
            <span>本ページのバージョン・料金・要件情報は 2026年12月3日に公式ページで確認した内容です。</span>
          </p>
        </section>
      </div>
    </div>
  );
}
