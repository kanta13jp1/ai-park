"use client";

import { useMemo, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import Link from "next/link";
import {
  Sparkles,
  Layers,
  ShieldCheck,
  BookOpen,
  ExternalLink,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Zap,
  Lightbulb,
  ArrowRight,
} from "lucide-react";
import HeroBanner from "@/components/HeroBanner";
import UnderConstructionAlert from "@/components/UnderConstructionAlert";
import SpotlightCard from "@/components/SpotlightCard";
import TiltCard from "@/components/TiltCard";
import { playCyberClick, playCyberHover } from "@/lib/sound";
import {
  museOverview,
  museAccess,
  museCapabilities,
  museSecurityPoints,
  musePlans,
  musePlanNote,
  museFaqs,
  officialDocLinks,
  type CapabilityCategory,
} from "@/data/muse-info";

type TabId = "overview" | "capabilities" | "security" | "reference";

const TABS: { id: TabId; label: string; icon: typeof Sparkles }[] = [
  { id: "overview", label: "全体像・始め方", icon: Sparkles },
  { id: "capabilities", label: "できること", icon: Layers },
  { id: "security", label: "安全・プライバシ", icon: ShieldCheck },
  { id: "reference", label: "リファレンス・FAQ", icon: BookOpen },
];

const CAPABILITY_CATEGORIES: CapabilityCategory[] = [
  "すべて",
  "タスク実行",
  "目標・計画",
  "連携・決済",
  "記憶・提案",
  "コミュニケーション",
];

export default function MuseInfoPage() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [capabilityCategory, setCapabilityCategory] = useState<CapabilityCategory>("すべて");
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const filteredCapabilities = useMemo(
    () =>
      capabilityCategory === "すべて"
        ? museCapabilities
        : museCapabilities.filter((c) => c.category === capabilityCategory),
    [capabilityCategory]
  );

  const selectTab = (tab: TabId) => setActiveTab(tab);

  const handleTabKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const tabOrder = TABS.map((t) => t.id);
    const currentIndex = tabOrder.indexOf(activeTab);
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
    document.getElementById(`mu-tab-${nextTab}`)?.focus();
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-50/70 min-h-screen">
      <HeroBanner
        title="Muse 情報局"
        subtitle="Meta のパーソナルAIエージェント Muse の公式発表に基づく概要・できること・安全とプライバシ・料金プラン"
      />

      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* 一部工事中の誠実な注記（社内お知らせ・社内FAQは準備中） */}
        <UnderConstructionAlert
          title="🚧 一部工事中（公式発表に基づく概要を公開中）"
          statusType="construction"
          message="Meta Muse の公式発表に基づく概要・できること・安全とプライバシ・FAQ を公開しています。社内向けのお知らせ・社内固有の FAQ は現在準備中です。Muse は提供開始直後の製品で、機能や提供地域は順次拡大されています。最新の提供状況は公式発表を確認してください。"
          prepDetails="社内向けお知らせ・社内での利用ルール案内を順次追加予定"
          releaseDate="未定"
        />

        {/* Anthropic Claude とは別製品である旨の案内 */}
        <TiltCard maxTilt={2.5} glareOpacity={0.05} className="rounded-3xl">
          <div className="rounded-3xl border border-violet-100 bg-violet-50/60 px-5 py-4 flex flex-wrap items-center gap-3">
            <p className="text-sm text-slate-700 flex-1 min-w-[240px]">
              本ページの <strong>Muse</strong> は Meta のパーソナルAIエージェントです。Anthropic の
              Claude / Muse については、別のハブで解説しています。
            </p>
            <Link
              href="/claude-code-info"
              onClick={() => playCyberClick()}
              onMouseEnter={() => playCyberHover()}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-violet-700 hover:text-violet-900"
            >
              Claude Code情報局へ
              <ArrowRight size={16} />
            </Link>
          </div>
        </TiltCard>

        {/* タブナビゲーション（WAI-ARIA APG タブパターン） */}
        <div
          className="mu-tablist-container flex flex-wrap gap-2"
          role="tablist"
          aria-label="Muse 情報局のセクション"
          onKeyDown={handleTabKeyDown}
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                id={`mu-tab-${tab.id}`}
                role="tab"
                aria-selected={selected}
                aria-controls={`mu-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => {
                  playCyberClick();
                  selectTab(tab.id);
                }}
                onMouseEnter={() => playCyberHover()}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-all ${
                  selected
                    ? "bg-violet-600 text-white shadow"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-violet-300 hover:text-violet-700"
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 全体像・始め方 */}
        {activeTab === "overview" && (
          <section
            id="mu-panel-overview"
            role="tabpanel"
            aria-labelledby="mu-tab-overview"
            className="space-y-8"
          >
            <SpotlightCard className="rounded-3xl border border-slate-200 bg-white p-6">
              <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                <Sparkles className="text-violet-600" size={22} />
                Muse とは
              </h2>
              <p className="mt-1 text-sm font-bold text-violet-700">{museOverview.tagline}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{museOverview.summary}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {museOverview.keyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-violet-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-slate-500">
                出典:{" "}
                <a
                  href={museOverview.docUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-violet-700 hover:underline"
                >
                  Meta ニュースルーム発表記事
                  <ExternalLink size={12} />
                </a>
              </p>
            </SpotlightCard>

            <div>
              <h3 className="text-lg font-black text-slate-900">利用できる場所（始め方）</h3>
              <p className="mt-1 text-sm text-slate-600">
                Muse アプリや Web から、他の人にメッセージを送るのと同じ感覚で対話できます。サブスクリプションの申込はモバイルアプリまたは Web から、Meta アカウントで行います（公式ヘルプ記載）。
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {museAccess.map((access) => (
                  <div key={access.id} className="rounded-2xl border border-slate-200 bg-white p-5">
                    <h4 className="text-sm font-black text-slate-900">{access.surface}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">{access.howTo}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-black text-slate-900">料金プラン（公式ヘルプ記載）</h3>
              <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                <table className="w-full min-w-[640px] text-sm">
                  <caption className="sr-only">Muse の料金プラン比較</caption>
                  <thead>
                    <tr className="bg-slate-50 text-left">
                      <th scope="col" className="whitespace-nowrap px-4 py-3 font-black text-slate-900">プラン</th>
                      <th scope="col" className="whitespace-nowrap px-4 py-3 font-black text-slate-900">料金</th>
                      <th scope="col" className="whitespace-nowrap px-4 py-3 font-black text-slate-900">週間利用量</th>
                      <th scope="col" className="whitespace-nowrap px-4 py-3 font-black text-slate-900">備考</th>
                    </tr>
                  </thead>
                  <tbody>
                    {musePlans.map((plan) => (
                      <tr key={plan.id} className="border-t border-slate-100">
                        <th scope="row" className="whitespace-nowrap px-4 py-3 text-left font-bold text-slate-900">
                          {plan.name}
                        </th>
                        <td className="whitespace-nowrap px-4 py-3 text-slate-700">{plan.price}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-slate-700">{plan.weeklyAllowance}</td>
                        <td className="px-4 py-3 text-slate-700">{plan.extra}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-500">{musePlanNote}</p>
            </div>
          </section>
        )}

        {/* できること */}
        {activeTab === "capabilities" && (
          <section
            id="mu-panel-capabilities"
            role="tabpanel"
            aria-labelledby="mu-tab-capabilities"
            className="space-y-6"
          >
            <div className="flex flex-wrap gap-2" role="group" aria-label="できることのカテゴリ絞り込み">
              {CAPABILITY_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={capabilityCategory === category}
                  onClick={() => {
                    playCyberClick();
                    setCapabilityCategory(category);
                  }}
                  onMouseEnter={() => playCyberHover()}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                    capabilityCategory === category
                      ? "bg-violet-600 text-white"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-violet-300"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {filteredCapabilities.length === 0 ? (
              <p className="text-sm text-slate-600">該当する項目がありません。</p>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {filteredCapabilities.map((capability) => (
                  <article
                    key={capability.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5"
                  >
                    <p className="text-[11px] font-black tracking-wide text-violet-600">
                      {capability.category}
                    </p>
                    <h3 className="mt-1 text-base font-black text-slate-900">{capability.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">{capability.summary}</p>
                    <ul className="mt-3 space-y-1.5">
                      {capability.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2 text-sm text-slate-700">
                          <Zap size={14} className="mt-1 shrink-0 text-violet-500" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-xs text-slate-500">
                      出典:{" "}
                      <a
                        href={capability.docUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-violet-700 hover:underline"
                      >
                        Meta ニュースルーム
                        <ExternalLink size={12} />
                      </a>
                    </p>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* 安全・プライバシ */}
        {activeTab === "security" && (
          <section
            id="mu-panel-security"
            role="tabpanel"
            aria-labelledby="mu-tab-security"
            className="space-y-6"
          >
            <p className="flex items-start gap-2 text-sm leading-relaxed text-slate-700">
              <Lightbulb size={16} className="mt-0.5 shrink-0 text-violet-600" />
              <span>
                パーソナルエージェントはメールや決済に近い領域を扱うため、Meta は「プライバシー、安全性、セキュリティを前提とした設計」を公式発表で強調しています。以下はその具体策として発表された内容です。
              </span>
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              {museSecurityPoints.map((point) => (
                <article key={point.id} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="flex items-start gap-2 text-base font-black text-slate-900">
                    <ShieldCheck size={18} className="mt-0.5 shrink-0 text-violet-600" />
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{point.description}</p>
                  <p className="mt-3 text-xs text-slate-500">
                    出典:{" "}
                    <a
                      href={point.docUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-violet-700 hover:underline"
                    >
                      Meta ニュースルーム
                      <ExternalLink size={12} />
                    </a>
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* リファレンス・FAQ */}
        {activeTab === "reference" && (
          <section
            id="mu-panel-reference"
            role="tabpanel"
            aria-labelledby="mu-tab-reference"
            className="space-y-8"
          >
            <div>
              <h3 className="text-lg font-black text-slate-900">公式リンク集</h3>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {officialDocLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playCyberClick()}
                    onMouseEnter={() => playCyberHover()}
                    className="block rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-violet-300 hover:shadow"
                  >
                    <span className="flex items-start gap-2 text-sm font-black text-slate-900">
                      <BookOpen size={16} className="mt-0.5 shrink-0 text-violet-600" />
                      {link.label}
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-slate-700">
                      {link.description}
                    </span>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-violet-700">
                      公式ページを開く
                      <ExternalLink size={12} />
                    </span>
                  </a>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-500">
                プラン詳細は Meta 公式ヘルプ「About Muse subscriptions」、アプリの入手先は AI at Meta の
                ダウンロードページで案内されています（両ページは本サイトの自動リンク検証の対象外のため、リンク集には含めていません）。
              </p>
            </div>

            <div>
              <h3 className="flex items-center gap-2 text-lg font-black text-slate-900">
                <HelpCircle className="text-violet-600" size={20} />
                よくある質問（公式発表に基づく回答）
              </h3>
              <div className="mt-4 space-y-3">
                {museFaqs.map((faq) => {
                  const open = openFaqId === faq.id;
                  return (
                    <div key={faq.id} className="rounded-2xl border border-slate-200 bg-white">
                      <h4>
                        <button
                          type="button"
                          id={`mu-faq-button-${faq.id}`}
                          aria-expanded={open}
                          aria-controls={`mu-faq-panel-${faq.id}`}
                          onClick={() => {
                            playCyberClick();
                            setOpenFaqId(open ? null : faq.id);
                          }}
                          onMouseEnter={() => playCyberHover()}
                          className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-sm font-black text-slate-900"
                        >
                          <span>{faq.question}</span>
                          {open ? (
                            <ChevronUp size={18} className="shrink-0 text-violet-600" />
                          ) : (
                            <ChevronDown size={18} className="shrink-0 text-violet-600" />
                          )}
                        </button>
                      </h4>
                      {open && (
                        <div
                          id={`mu-faq-panel-${faq.id}`}
                          role="region"
                          aria-labelledby={`mu-faq-button-${faq.id}`}
                          className="px-5 pb-5"
                        >
                          <p className="text-sm leading-relaxed text-slate-700">{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
