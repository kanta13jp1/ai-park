"use client";

import Link from "next/link";
import TiltCard from "@/components/TiltCard";
import { playCyberClick, playCyberHover } from "@/lib/sound";
import {
  ArrowLeft,
  Lightbulb,
  Cpu,
  BarChart3,
  Sparkles,
  Layers,
  ArrowRight,
  Calendar,
  TrendingUp,
  Building2,
  Plug,
} from "lucide-react";

export default function AgentToolsHubPage() {
  const hubCards = [
    {
      id: "ai-projects",
      title: "社内AIプロジェクト一覧",
      desc: "各部署の実際の活用事例・取り組みを知りたい方はこちら！",
      detail:
        "各部署で進行中のAI活用プロジェクトの概要、使っているツール、効果、課題を一覧で確認できます。GitHub Issue 起票で自動掲載されます。",
      icon: Building2,
      iconColor: "text-blue-600",
      iconBg: "bg-blue-50 border-blue-200",
      href: "/ai-projects",
      badge: "β版",
      badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
      statusType: "active",
      tags: ["#社内事例", "#自動掲載", "#GitHub Issue連携"],
    },
    {
      id: "idea-board",
      title: "アイデア宣言ボード",
      desc: "AIエージェントの宣言をしたい方はこちら！",
      detail:
        "「こんな作業を自動化したい」などのアイデアや現場の課題を宣言し、協力者を募る掲示板です。宣言すると Google Chat の「AI勉強会」スペースに通知されます。",
      icon: Lightbulb,
      iconColor: "text-amber-500",
      iconBg: "bg-amber-50 border-amber-200",
      href: "/idea-board",
      badge: "β版",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
      statusType: "active",
      tags: ["#アイデア起票", "#メンバー募集", "#AI推進担当へのフィードバック"],
    },
    {
      id: "mcp-hub",
      title: "MCP 外部ツール連携",
      desc: "Antigravity と外部ツールをつなぐ MCP の仕組み・設定方法・安全確認はこちら！",
      detail:
        "Model Context Protocol（MCP）の仕組み＆構成ガイド、mcp_config.json 設定テンプレート 3 種、安全利用チェックリストを掲載しています（社内で許可する MCP サーバー一覧・申請フローは準備中です）。",
      icon: Plug,
      iconColor: "text-teal-600",
      iconBg: "bg-teal-50 border-teal-200",
      href: "/mcp-hub",
      badge: "🚧 工事中",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
      statusType: "construction",
      tags: ["#MCP仕組みガイド", "#mcp_config.json", "#安全チェックリスト", "#許可一覧準備中"],
    },
    {
      id: "agent-cases",
      title: "AI Agent Case (Subagents活用事例)",
      desc: "AI Park 実運用エージェント（6種）・Subagents / Swarm 使い分けガイド・テンプレートはこちら！",
      detail:
        "リポジトリ実在エージェント 6 種・Subagents / Workflow / Agent Swarms 比較ガイド・定義テンプレートを掲載中（各部署の業務導入事例は収集中のため一部工事中です）。",
      icon: Cpu,
      iconColor: "text-purple-600",
      iconBg: "bg-purple-50 border-purple-200",
      href: "/agent-cases",
      badge: "🚧 工事中",
      badgeColor: "bg-purple-100 text-purple-800 border-purple-200",
      statusType: "poc",
      tags: ["#実運用エージェント6種", "#Swarmガイド", "#定義テンプレート", "#部署事例準備中"],
    },
    {
      id: "adoption",
      title: "社内活用状況",
      desc: "各部のAI活用状況を知りたいときはこちら！",
      detail:
        "全社・部署ごとの AI ツールの利用状況と効果を表示する予定です（実データとの連携を準備中）。",
      icon: BarChart3,
      iconColor: "text-sky-600",
      iconBg: "bg-sky-50 border-sky-200",
      href: "/adoption",
      badge: "🚧 工事中",
      badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
      statusType: "poc",
      tags: ["#部門別利用率", "#工数削減ROI", "#活用アンケート"],
    },
    {
      id: "gemini-stats",
      title: "Antigravity利用監視 (Gemini利用率)",
      desc: "社内の Antigravity 利用推移・90日無料トライアル残高はこちら！",
      detail:
        "社内 Google Cloud プロジェクト経由の Antigravity 利用実績・課金推移を自動同期で可視化しています。",
      icon: TrendingUp,
      iconColor: "text-indigo-600",
      iconBg: "bg-indigo-50 border-indigo-200",
      href: "/gemini-stats",
      badge: "β版",
      badgeColor: "bg-indigo-100 text-indigo-800 border-indigo-200",
      statusType: "poc",
      tags: ["#CloudBilling", "#無料トライアル", "#利用監視"],
    },
    {
      id: "tools-hub",
      title: "AI Tool Hub",
      desc: "社内AI利用のセキュリティ基準と注意事項はこちら",
      detail:
        "社内AI利用のセキュリティ基準（Level 1〜3）と注意事項5箇条をまとめています。会社として使えるツールの一覧は準備中です。",
      icon: Sparkles,
      iconColor: "text-cyan-600",
      iconBg: "bg-cyan-50 border-cyan-200",
      href: "/tools-hub",
      badge: "🚧 工事中",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
      statusType: "construction",
      tags: ["#セキュリティ基準", "#注意事項5箇条", "#準備中"],
    },
    {
      id: "nano-banana-parallax",
      title: "Nano Banana 3 パララックスPoC",
      desc: "AI生成画像のレイヤーとスクロール演出を確認する技術PoCはこちら",
      detail:
        "gemini-nano-banana-3で生成した3シーン×3レイヤーのWebP画像を使い、スクロール量とポインター移動で奥行きを出します。描かれた工房は実在の施設ではなく、申込受付も行いません。",
      icon: Layers,
      iconColor: "text-amber-600",
      iconBg: "bg-amber-50 border-amber-200",
      href: "/nano-banana-parallax",
      badge: "🧪 PoC中",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
      statusType: "poc",
      tags: ["#AI生成画像", "#パララックス", "#技術PoC"],
    },
  ];

  const steps = [
    {
      num: "01",
      title: "アイデアを宣言する",
      desc: "「アイデア宣言ボード」に現場の課題や自動化したい業務を投稿。AI推進担当や他部署からのアドバイス・協力者を募ります。",
      linkText: "アイデア宣言ボードへ",
      href: "/idea-board",
    },
    {
      num: "02",
      title: "社内プロジェクトを参考に開発・PoC",
      desc: "「社内AIプロジェクト一覧」から他部署の既存事例やツール構成、課題と効果を参考にし、迅速にプロトタイプを構築します。",
      linkText: "社内プロジェクト一覧を見る",
      href: "/ai-projects",
    },
    {
      num: "03",
      title: "効果を測定し全社へ共有",
      desc: "効果や気づきを整理し、「社内活用状況（工事中）」や「AI活用インタビュー（準備中）」を通じてノウハウを共有していきます。",
      linkText: "活用状況を見る",
      href: "/adoption",
    },
  ];

  return (
    <div className="flex-1 flex flex-col bg-slate-50 min-h-screen">
      {/* 1. 参考サイト風 オーシャンブルー・ヘッダー */}
      <div className="bg-gradient-to-r from-sky-600 via-sky-500 to-blue-600 text-white shadow-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10">
          {/* ホームに戻るリンク */}
          <Link
            href="/"
            className="inline-flex items-center space-x-1.5 text-xs text-sky-100 hover:text-white transition-colors mb-6 group cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>AI Park ホームに戻る</span>
          </Link>

          {/* タイトルエリア */}
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/20 backdrop-blur-xs border border-white/30 flex items-center justify-center text-3xl sm:text-4xl shadow-md shrink-0">
              🤖
            </div>
            <div>
              <div className="inline-block px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-bold tracking-wide mb-1 border border-white/20">
                Agent & Tools Portal
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
                エージェント・ツール
              </h1>
              <p className="text-xs sm:text-sm text-sky-100 mt-1 font-medium max-w-xl">
                自律型AIエージェントの開発宣言から、社内実稼働事例、活用状況ダッシュボードまでをワンストップで俯瞰する総合ハブ
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. メインコンテンツエリア */}
      <div className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-12">
        {/* ======================================================== */}
        {/* ハブカード一覧（参考サイトの1カラム縦型カード完全再現） */}
        {/* ======================================================== */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <div className="flex items-center space-x-2">
              <Layers className="w-5 h-5 text-sky-600" />
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                エージェント・ツール一覧
              </h2>
            </div>
            <span className="text-xs text-slate-500 font-medium">
              目的のカードをクリックして各機能へアクセス
            </span>
          </div>

          <div className="space-y-4">
            {hubCards.map((card) => {
              const Icon = card.icon;
              return (
                <TiltCard
                  key={card.id}
                  maxTilt={4}
                  glareOpacity={0.08}
                  className="rounded-2xl"
                >
                  <Link
                    href={card.href}
                    onClick={() => playCyberClick()}
                    onMouseEnter={() => playCyberHover()}
                    className="block bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-2xs hover:shadow-md hover:border-sky-300 transition-all group relative overflow-hidden cursor-pointer"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="flex items-start space-x-4">
                        {/* アイコンバッジ */}
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border shadow-2xs group-hover:scale-105 transition-transform ${card.iconBg}`}
                        >
                          <Icon className={`w-6 h-6 ${card.iconColor}`} />
                        </div>

                        {/* テキスト情報 */}
                        <div className="space-y-1.5 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                              {card.title}
                            </h3>
                            <span
                              className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${card.badgeColor}`}
                            >
                              {card.badge}
                            </span>
                          </div>

                          {/* 参考サイト完全再現のキャッチコピー */}
                          <p className="text-xs sm:text-sm font-semibold text-slate-700">
                            {card.desc}
                          </p>

                          {/* 詳細説明 */}
                          <p className="text-xs text-slate-500 leading-relaxed pt-0.5">
                            {card.detail}
                          </p>

                          {/* タグ一覧 */}
                          <div className="flex flex-wrap items-center gap-1.5 pt-2">
                            {card.tags.map((tag, tIdx) => (
                              <span
                                key={tIdx}
                                className="text-[10px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* 矢印アイコン */}
                      <div className="shrink-0 self-end sm:self-center">
                        <div className="w-9 h-9 rounded-xl bg-slate-50 group-hover:bg-sky-500 text-slate-400 group-hover:text-white flex items-center justify-center transition-colors shadow-2xs">
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              );
            })}
          </div>
        </section>

        {/* ======================================================== */}
        {/* エージェント活用の3ステップガイド */}
        {/* ======================================================== */}
        <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-sky-950 text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-6">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-[11px] font-bold tracking-widest uppercase text-sky-400 font-mono">
                How to leverage agents
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                自律型エージェント活用の3ステップ
              </h2>
              <p className="text-xs text-slate-300 max-w-xl">
                個人のちょっとした業務自動化から、チーム・全社展開までをスムーズに進めるための推進サイクル
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-2">
              {steps.map((st) => (
                <TiltCard
                  key={st.num}
                  maxTilt={6}
                  glareOpacity={0.12}
                  className="h-full rounded-2xl"
                >
                  <div
                    onMouseEnter={() => playCyberHover()}
                    className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:bg-white/15 transition-colors h-full"
                  >
                    <div className="space-y-2">
                      <span className="text-2xl font-black text-sky-400 font-mono">
                        {st.num}
                      </span>
                      <h3 className="text-sm font-bold text-white">
                        {st.title}
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {st.desc}
                      </p>
                    </div>
                    <Link
                      href={st.href}
                      onClick={() => playCyberClick()}
                      className="inline-flex items-center space-x-1 text-xs font-bold text-sky-300 hover:text-white transition-colors pt-2 border-t border-white/10"
                    >
                      <span>{st.linkText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 開発ロードマップ連携バナー */}
        {/* ======================================================== */}
        <TiltCard maxTilt={3} glareOpacity={0.06} className="rounded-2xl">
          <div
            onMouseEnter={() => playCyberHover()}
            className="p-5 rounded-2xl bg-white border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-2xs"
          >
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-sky-600" />
                <h2 className="text-sm font-bold text-slate-900">
                  PoC中・工事中機能の正式稼働スケジュール
                </h2>
              </div>
              <p className="text-xs text-slate-500">
                各機能の解除条件や現在の開発ステータスは「開発ロードマップ」にて公開しています。
              </p>
            </div>
            <Link
              href="/roadmap"
              onClick={() => playCyberClick()}
              className="shrink-0 px-4 py-2 rounded-xl bg-slate-900 hover:bg-sky-600 text-white text-xs font-bold transition-colors inline-flex items-center space-x-1.5"
            >
              <span>開発ロードマップを確認する</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </TiltCard>
      </div>
    </div>
  );
}
