"use client";

import { useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  Cloud,
  FileText,
  Layers,
  ListChecks,
  MonitorSmartphone,
  MousePointerClick,
  Sparkles,
  SquareTerminal,
  Table2,
  Wrench,
} from "lucide-react";
import HeroBanner from "@/components/HeroBanner";
import UnderConstructionAlert from "@/components/UnderConstructionAlert";
import TiltCard from "@/components/TiltCard";
import { playCyberClick, playCyberHover } from "@/lib/sound";
import {
  codexCommands,
  codexConfigTemplates,
  codexFaqs,
  codexFeatures,
  codexModels,
  codexModelsNote,
  codexOverview,
  codexPlans,
  codexPlansNote,
  codexSurfaces,
  officialDocLinks,
  practicalExamples,
  usageComparison,
  type ExampleCategory,
  type FeatureCategory,
} from "@/data/codex-info";

type TabId = "overview" | "features" | "examples" | "reference";

const tabDefs: { id: TabId; label: string; icon: typeof Sparkles }[] = [
  { id: "overview", label: "概要", icon: Sparkles },
  { id: "features", label: "機能解説", icon: BookOpen },
  { id: "examples", label: "実務の実行例", icon: MousePointerClick },
  { id: "reference", label: "リファレンス・FAQ", icon: Table2 },
];

const featureCategories: FeatureCategory[] = [
  "すべて",
  "実行環境",
  "カスタマイズ・指示",
  "連携・拡張",
  "セキュリティ・権限",
  "自動化・運用",
];
const exampleCategories: ExampleCategory[] = [
  "すべて",
  "調査・設計",
  "実装・リファクタ",
  "テスト・レビュー",
  "自動化・標準化",
];

export default function CodexInfoPage() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [featureCategory, setFeatureCategory] = useState<FeatureCategory>("すべて");
  const [exampleCategory, setExampleCategory] = useState<ExampleCategory>("すべて");
  const [openFaqIds, setOpenFaqIds] = useState<string[]>([]);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const filteredFeatures =
    featureCategory === "すべて"
      ? codexFeatures
      : codexFeatures.filter((feature) => feature.category === featureCategory);
  const filteredExamples =
    exampleCategory === "すべて"
      ? practicalExamples
      : practicalExamples.filter((example) => example.category === exampleCategory);

  const selectTab = (index: number) => {
    setActiveTab(tabDefs[index].id);
    tabRefs.current[index]?.focus();
  };

  const onTabKeyDown = (event: ReactKeyboardEvent, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabDefs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabDefs.length) % tabDefs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabDefs.length - 1;
    if (nextIndex !== null) {
      event.preventDefault();
      selectTab(nextIndex);
    }
  };

  const toggleFaq = (id: string) => {
    setOpenFaqIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-50/70 min-h-screen">
      <HeroBanner
        title="Codex 情報局"
        subtitle="OpenAI Codex のサーフェス・最新モデル・AGENTS.md と設定・Skills / MCP の公式仕様に基づく機能解説と実務ガイド"
      />

      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* 一部工事中の誠実な注記（社内お知らせ・社内FAQは準備中） */}
        <UnderConstructionAlert
          title="🚧 一部工事中（機能解説・実務実行例を公開中）"
          statusType="construction"
          message="OpenAI Codex の公式機能解説・サーフェスとモデルの整理・実務向け実行例を公開しています。社内向けのお知らせ・社内固有の FAQ は現在準備中です。"
          prepDetails="社内向けお知らせ・社内での利用ルール案内を順次追加予定"
          releaseDate="未定"
        />

        {/* 他のコーディングエージェント情報局への案内 */}
        <TiltCard maxTilt={2.5} glareOpacity={0.05} className="rounded-3xl">
          <div className="rounded-3xl border border-teal-100 bg-teal-50/60 px-5 py-4 flex flex-wrap items-center gap-3">
            <p className="text-sm text-slate-700 flex-1 min-w-[240px]">
              本ページの <strong>Codex</strong> は OpenAI のコーディングエージェントです。Anthropic の
              Claude / Muse、Meta の Muse については、それぞれ別のハブで解説しています。
            </p>
            <Link
              href="/claude-code-info"
              onClick={() => playCyberClick()}
              onMouseEnter={() => playCyberHover()}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:text-teal-900"
            >
              Claude Code情報局へ
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/muse-info"
              onClick={() => playCyberClick()}
              onMouseEnter={() => playCyberHover()}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:text-teal-900"
            >
              Muse情報局へ
              <ArrowRight size={16} />
            </Link>
          </div>
        </TiltCard>

        <div
          role="tablist"
          aria-label="Codex情報局のカテゴリ"
          className="flex flex-wrap gap-2"
        >
          {tabDefs.map((tab, index) => {
            const Icon = tab.icon;
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`cx-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`cx-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => {
                  playCyberClick();
                  setActiveTab(tab.id);
                }}
                onMouseEnter={() => playCyberHover()}
                onKeyDown={(event) => onTabKeyDown(event, index)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 ${
                  selected
                    ? "bg-teal-700 text-white shadow-sm"
                    : "bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-teal-50 hover:text-teal-800"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === "overview" && (
          <section
            role="tabpanel"
            id="cx-panel-overview"
            aria-labelledby="cx-tab-overview"
            className="space-y-8"
          >
            <div className="rounded-2xl border border-teal-100 bg-white p-6 sm:p-8 shadow-sm">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl font-bold text-gray-900">{codexOverview.name} とは</h2>
                <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800">
                  提供: {codexOverview.provider}
                </span>
              </div>
              <p className="mt-3 text-sm font-medium text-teal-800">{codexOverview.tagline}</p>
              <p className="mt-4 leading-7 text-gray-700">{codexOverview.summary}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {codexOverview.keyPoints.map((point) => (
                  <li key={point} className="flex gap-2 text-sm leading-6 text-gray-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <a
                href={codexOverview.docUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
              >
                <Cloud className="h-4 w-4" aria-hidden="true" />
                公式 Codex Cloud ページを見る
              </a>
            </div>

            <section aria-labelledby="cx-surfaces-heading">
              <div className="mb-4 flex items-center gap-2">
                <MonitorSmartphone className="h-5 w-5 text-teal-700" aria-hidden="true" />
                <h2 id="cx-surfaces-heading" className="text-xl font-bold text-gray-900">
                  Codex が動く場所（サーフェス）
                </h2>
              </div>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {codexSurfaces.map((surface) => (
                  <div
                    key={surface.id}
                    className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-bold text-gray-900">{surface.name}</h3>
                      <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-700">
                        {surface.badge}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-medium text-teal-800">{surface.tagline}</p>
                    <p className="mt-3 text-sm leading-6 text-gray-600">{surface.description}</p>
                    <ul className="mt-4 space-y-2">
                      {surface.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2 text-sm leading-6 text-gray-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 rounded-lg bg-teal-50 p-3 text-sm leading-6 text-teal-900">
                      <span className="font-semibold">向いている人: </span>
                      {surface.recommendedFor}
                    </p>
                    <a
                      href={surface.docUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900"
                    >
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      公式ドキュメント
                    </a>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="cx-models-heading">
              <div className="mb-4 flex items-center gap-2">
                <Layers className="h-5 w-5 text-teal-700" aria-hidden="true" />
                <h2 id="cx-models-heading" className="text-xl font-bold text-gray-900">
                  最新モデル（公式 Models ページ）
                </h2>
              </div>
              <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <caption className="sr-only">Codex の推奨モデル一覧（モデル ID・位置づけ・コンテキスト）</caption>
                  <thead className="bg-teal-50 text-teal-950">
                    <tr>
                      <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">モデル</th>
                      <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">モデル ID</th>
                      <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">位置づけ</th>
                      <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">コンテキスト</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {codexModels.map((model) => (
                      <tr key={model.id}>
                        <th scope="row" className="px-4 py-3 font-semibold text-gray-900">
                          {model.name}
                        </th>
                        <td className="px-4 py-3 font-mono text-xs text-gray-700">{model.modelId}</td>
                        <td className="px-4 py-3 leading-6 text-gray-700">{model.positioning}</td>
                        <td className="px-4 py-3 leading-6 text-gray-700">{model.contextNote ?? "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-6 text-gray-600">{codexModelsNote}</p>
            </section>

            <section aria-labelledby="cx-compare-heading">
              <div className="mb-4 flex items-center gap-2">
                <Table2 className="h-5 w-5 text-teal-700" aria-hidden="true" />
                <h2 id="cx-compare-heading" className="text-xl font-bold text-gray-900">
                  サーフェスの使い分け
                </h2>
              </div>
              <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <caption className="sr-only">Codex のサーフェス比較表</caption>
                  <thead className="bg-teal-50 text-teal-950">
                    <tr>
                      <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">サーフェス</th>
                      <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">入口</th>
                      <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">対象範囲</th>
                      <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">向いている用途</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {usageComparison.map((row) => (
                      <tr key={row.surface}>
                        <th scope="row" className="px-4 py-3 font-semibold text-gray-900">
                          {row.surface}
                        </th>
                        <td className="px-4 py-3 text-gray-700">{row.entryPoint}</td>
                        <td className="px-4 py-3 text-gray-700">{row.scope}</td>
                        <td className="px-4 py-3 text-gray-700">{row.bestUseCase}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section aria-labelledby="cx-siblings-heading">
              <div className="mb-4 flex items-center gap-2">
                <Bot className="h-5 w-5 text-teal-700" aria-hidden="true" />
                <h2 id="cx-siblings-heading" className="text-xl font-bold text-gray-900">
                  他のコーディングエージェント情報局
                </h2>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                  <h3 className="font-bold text-gray-900">Claude Code情報局（Anthropic）</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    Anthropic のコーディングエージェント Claude Code の導入・サーフェス・機能解説・実務実行例・料金プランを公式仕様ベースで整理した情報局です。
                  </p>
                  <Link
                    href="/claude-code-info"
                    onClick={() => playCyberClick()}
                    onMouseEnter={() => playCyberHover()}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900"
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    Claude Code情報局を見る
                  </Link>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                  <h3 className="font-bold text-gray-900">Muse情報局（Meta）</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    Meta のパーソナル AI「Muse」の公開情報と料金プランを公式情報ベースで整理した情報局です。
                  </p>
                  <Link
                    href="/muse-info"
                    onClick={() => playCyberClick()}
                    onMouseEnter={() => playCyberHover()}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900"
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    Muse情報局を見る
                  </Link>
                </div>
              </div>
            </section>
          </section>
        )}

        {activeTab === "features" && (
          <section
            role="tabpanel"
            id="cx-panel-features"
            aria-labelledby="cx-tab-features"
            className="space-y-6"
          >
            <div>
              <h2 className="text-2xl font-bold text-gray-900">機能解説</h2>
              <p className="mt-2 leading-7 text-gray-600">
                AGENTS.md や config.toml による指示と設定、Skills・MCP・サブエージェント、サンドボックスと承認、自動化まで、公式ドキュメントの記載に基づいて整理しています。
              </p>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="機能カテゴリで絞り込む">
              {featureCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={featureCategory === category}
                  onClick={() => {
                    playCyberClick();
                    setFeatureCategory(category);
                  }}
                  onMouseEnter={() => playCyberHover()}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 ${
                    featureCategory === category
                      ? "bg-teal-700 text-white"
                      : "bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-teal-50"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            <p role="status" aria-live="polite" className="text-sm text-gray-500">
              {filteredFeatures.length} 件の機能を表示しています
            </p>
            <div className="grid gap-4 lg:grid-cols-2">
              {filteredFeatures.map((feature) => (
                <div key={feature.id} className="h-full rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-teal-100 px-2.5 py-1 text-xs font-semibold text-teal-800">
                      {feature.category}
                    </span>
                    {feature.shortcutOrSyntax && (
                      <code className="rounded bg-gray-100 px-2 py-1 font-mono text-xs text-gray-800">
                        {feature.shortcutOrSyntax}
                      </code>
                    )}
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-gray-900">{feature.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{feature.summary}</p>
                  <ul className="mt-4 space-y-2">
                    {feature.details.map((detail) => (
                      <li key={detail} className="flex gap-2 text-sm leading-6 text-gray-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 rounded-lg bg-teal-50 p-3 text-sm leading-6 text-teal-900">
                    <span className="font-semibold">実務メモ: </span>
                    {feature.practicalTip}
                  </p>
                  <a
                    href={feature.docUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900"
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    公式ドキュメントで確認
                  </a>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === "examples" && (
          <section
            role="tabpanel"
            id="cx-panel-examples"
            aria-labelledby="cx-tab-examples"
            className="space-y-6"
          >
            <div>
              <h2 className="text-2xl font-bold text-gray-900">実務の実行例</h2>
              <p className="mt-2 leading-7 text-gray-600">
                公式ドキュメントや公式ページのデモで扱われている進め方をもとに、一般的な開発業務へ当てはめた実行例です。プロンプト例、手順、確認ポイントをセットで示します。
              </p>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="実行例カテゴリで絞り込む">
              {exampleCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={exampleCategory === category}
                  onClick={() => {
                    playCyberClick();
                    setExampleCategory(category);
                  }}
                  onMouseEnter={() => playCyberHover()}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 ${
                    exampleCategory === category
                      ? "bg-teal-700 text-white"
                      : "bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-teal-50"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            <p role="status" aria-live="polite" className="text-sm text-gray-500">
              {filteredExamples.length} 件の実行例を表示しています
            </p>
            <div className="space-y-4">
              {filteredExamples.map((example) => (
                <div key={example.id} className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 shadow-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-teal-100 px-2.5 py-1 text-xs font-semibold text-teal-800">
                      {example.category}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900">{example.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-gray-600">{example.scene}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {example.usedFeatures.map((feature) => (
                      <span
                        key={feature}
                        className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 rounded-xl bg-gray-950 p-4 text-sm leading-6 text-gray-100">
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-teal-300">
                      <SquareTerminal className="h-4 w-4" aria-hidden="true" />
                      プロンプト例
                    </div>
                    <p className="whitespace-pre-wrap font-mono text-[13px]">{example.prompt}</p>
                  </div>
                  <div className="mt-5 grid gap-5 md:grid-cols-2">
                    <div>
                      <h4 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                        <ListChecks className="h-4 w-4 text-teal-700" aria-hidden="true" />
                        進め方
                      </h4>
                      <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-gray-700">
                        {example.workflowSteps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>
                    <div>
                      <h4 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                        <CheckCircle2 className="h-4 w-4 text-teal-700" aria-hidden="true" />
                        確認ポイント
                      </h4>
                      <ul className="mt-3 space-y-2">
                        {example.checkPoints.map((point) => (
                          <li key={point} className="flex gap-2 text-sm leading-6 text-gray-700">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === "reference" && (
          <section
            role="tabpanel"
            id="cx-panel-reference"
            aria-labelledby="cx-tab-reference"
            className="space-y-8"
          >
            <section aria-labelledby="cx-commands-heading">
              <div className="mb-4 flex items-center gap-2">
                <Wrench className="h-5 w-5 text-teal-700" aria-hidden="true" />
                <h2 id="cx-commands-heading" className="text-xl font-bold text-gray-900">
                  コマンド早見表
                </h2>
              </div>
              <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <caption className="sr-only">Codex の CLI コマンドとスラッシュコマンド一覧</caption>
                  <thead className="bg-teal-50 text-teal-950">
                    <tr>
                      <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">区分</th>
                      <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">コマンド</th>
                      <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">動作</th>
                      <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">備考</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {codexCommands.map((command) => (
                      <tr key={`${command.surface}-${command.keysOrCommand}`}>
                        <td className="px-4 py-3 text-gray-700">{command.surface}</td>
                        <td className="px-4 py-3">
                          <code className="rounded bg-gray-100 px-2 py-1 font-mono text-xs text-gray-900">
                            {command.keysOrCommand}
                          </code>
                        </td>
                        <td className="px-4 py-3 font-medium text-gray-900">{command.action}</td>
                        <td className="px-4 py-3 leading-6 text-gray-700">{command.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section aria-labelledby="cx-templates-heading">
              <div className="mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-teal-700" aria-hidden="true" />
                <h2 id="cx-templates-heading" className="text-xl font-bold text-gray-900">
                  設定テンプレート
                </h2>
              </div>
              <div className="grid gap-4 lg:grid-cols-3">
                {codexConfigTemplates.map((template) => (
                  <div key={template.id} className="h-full rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                    <h3 className="font-bold text-gray-900">{template.title}</h3>
                    <p className="mt-1 font-mono text-xs text-gray-500">{template.filePath}</p>
                    <p className="mt-3 text-sm leading-6 text-gray-600">{template.description}</p>
                    <pre className="mt-4 overflow-x-auto rounded-lg bg-gray-950 p-4 text-xs leading-5 text-gray-100">
                      <code>{template.code}</code>
                    </pre>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="cx-plans-heading">
              <div className="mb-4 flex items-center gap-2">
                <Layers className="h-5 w-5 text-teal-700" aria-hidden="true" />
                <h2 id="cx-plans-heading" className="text-xl font-bold text-gray-900">
                  料金プラン（公式 Pricing）
                </h2>
              </div>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {codexPlans.map((plan) => (
                  <div key={plan.id} className="h-full rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-bold text-gray-900">{plan.name}</h3>
                      <span className="text-sm font-semibold text-teal-800">{plan.price}</span>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {plan.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2 text-sm leading-6 text-gray-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-sm leading-6 text-gray-600">{codexPlansNote}</p>
            </section>

            <section aria-labelledby="cx-docs-heading">
              <div className="mb-4 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-teal-700" aria-hidden="true" />
                <h2 id="cx-docs-heading" className="text-xl font-bold text-gray-900">
                  公式ドキュメントリンク集
                </h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {officialDocLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:border-teal-300 hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
                  >
                    <span className="font-semibold text-gray-900">{link.label}</span>
                    <span className="mt-1 block text-sm leading-6 text-gray-600">{link.description}</span>
                  </a>
                ))}
              </div>
            </section>

            <section aria-labelledby="cx-faq-heading">
              <div className="mb-4 flex items-center gap-2">
                <CircleHelp className="h-5 w-5 text-teal-700" aria-hidden="true" />
                <h2 id="cx-faq-heading" className="text-xl font-bold text-gray-900">
                  よくある質問
                </h2>
              </div>
              <div className="space-y-3">
                {codexFaqs.map((faq) => {
                  const open = openFaqIds.includes(faq.id);
                  return (
                    <div
                      key={faq.id}
                      className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
                    >
                      <h3>
                        <button
                          type="button"
                          aria-expanded={open}
                          aria-controls={`cx-faq-panel-${faq.id}`}
                          id={`cx-faq-button-${faq.id}`}
                          onClick={() => {
                            playCyberClick();
                            toggleFaq(faq.id);
                          }}
                          onMouseEnter={() => playCyberHover()}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500"
                        >
                          <span>
                            <span className="mr-2 rounded-full bg-teal-100 px-2 py-0.5 text-xs font-semibold text-teal-800">
                              {faq.category}
                            </span>
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`h-5 w-5 shrink-0 text-gray-500 transition-transform ${open ? "rotate-180" : ""}`}
                            aria-hidden="true"
                          />
                        </button>
                      </h3>
                      {open && (
                        <div
                          id={`cx-faq-panel-${faq.id}`}
                          role="region"
                          aria-labelledby={`cx-faq-button-${faq.id}`}
                          className="border-t border-gray-100 px-5 py-4 text-sm leading-7 text-gray-700"
                        >
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </section>
        )}
      </div>
    </div>
  );
}
