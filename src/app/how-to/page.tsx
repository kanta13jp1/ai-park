"use client";

import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Bot,
  FileText,
  Mic,
  Cloud,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  Terminal,
  ScrollText,
  GraduationCap,
  Wrench,
  AlertTriangle,
  BarChart3,
  Video,
} from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import TiltCard from "@/components/TiltCard";
import { playCyberClick, playCyberHover } from "@/lib/sound";

export default function HowToPage() {
  const mainHubCards = [
    {
      id: "tools",
      title: "AIツール一覧",
      desc: "社内確認中のAIツール候補とセキュリティ基準を確認したい方はこちら（PoC検証中）",
      icon: <Bot className="text-sky-600" size={32} />,
      iconBg: "bg-sky-50 border-sky-100",
      href: "/tools",
      badge: "🧪 PoC中",
      badgeColor: "bg-amber-100 text-amber-800",
      tags: ["ツール一覧", "セキュリティLevel 1-3"],
      highlights: "AIツールの一覧と、扱ってよいデータの基準（Level 1〜3）",
    },
    {
      id: "academy",
      title: "Antigravity Academy",
      desc: "動画と実践でAntigravityを体系的に学びたい方はこちら！",
      icon: <GraduationCap className="text-indigo-600" size={32} />,
      iconBg: "bg-indigo-50 border-indigo-100",
      href: "/academy",
      badge: "おすすめ・β版",
      badgeColor: "bg-indigo-100 text-indigo-800",
      tags: ["全12レッスン", "動画解説", "評価テスト", "修了証"],
      highlights: "Claude Academy スタイルの動画付き実践チュートリアルと修了証発行",
    },
    {
      id: "learning",
      title: "教育用コンテンツ",
      desc: "初級編チートシートや基礎知識を学びたい方はこちら！",
      icon: <FileText className="text-amber-600" size={32} />,
      iconBg: "bg-amber-50 border-amber-100",
      href: "/learning",
      badge: "基礎チートシート",
      tags: ["プロンプト集", "穴埋めコピー", "安全ルール", "チートシート"],
      highlights: "穴埋め入力ですぐ動く実務プロンプト集、安全利用ルール早見表、頼み方チートシート",
    },
    {
      id: "interviews",
      title: "AI活用インタビュー",
      desc: "他部署の活用事例が知りたい方はこちら！",
      icon: <Mic className="text-indigo-600" size={32} />,
      iconBg: "bg-indigo-50 border-indigo-100",
      href: "/interviews",
      badge: "📋 準備中",
      badgeColor: "bg-indigo-100 text-indigo-700",
      tags: ["取材立候補", "準備中"],
      highlights: "社内のAI活用事例の取材記事（準備中。取材の立候補を受付中）",
    },
    {
      id: "claude-code-info",
      title: "Claude Code情報局",
      desc: "Anthropic のコーディングエージェント Claude Code の導入・コマンド・CLAUDE.md・Skills / MCP の解説はこちら！",
      icon: <Sparkles className="text-orange-600" size={32} />,
      iconBg: "bg-orange-50 border-orange-100",
      href: "/claude-code-info",
      badge: "🚧 工事中",
      badgeColor: "bg-orange-100 text-orange-700",
      tags: ["Claude Code", "CLAUDE.md", "Skills", "MCP"],
      highlights: "Anthropic 公式ドキュメントに基づく Claude Code 機能解説ハブ（社内お知らせ等は準備中）",
    },
    {
      id: "muse-info",
      title: "Muse情報局",
      desc: "Meta のパーソナルAIエージェント Muse の概要・できること・安全とプライバシ・料金プランはこちら！",
      icon: <Sparkles className="text-violet-600" size={32} />,
      iconBg: "bg-violet-50 border-violet-100",
      href: "/muse-info",
      badge: "🚧 工事中",
      badgeColor: "bg-violet-100 text-violet-700",
      tags: ["Muse", "Meta", "AIエージェント", "Secure VM"],
      highlights: "Meta 公式発表に基づく Muse の概要・機能・安全/プライバシ解説ハブ（社内お知らせ等は準備中）",
    },
    {
      id: "codex-info",
      title: "Codex情報局",
      desc: "OpenAI Codex のサーフェス・最新モデル・AGENTS.md と設定・Skills / MCP の機能解説・実務の実行例はこちら！",
      icon: <Sparkles className="text-teal-600" size={32} />,
      iconBg: "bg-teal-50 border-teal-100",
      href: "/codex-info",
      badge: "🚧 工事中",
      badgeColor: "bg-teal-100 text-teal-700",
      tags: ["Codex", "OpenAI", "AGENTS.md", "MCP"],
      highlights: "OpenAI 公式ドキュメントに基づく Codex のサーフェス・モデル・機能解説ハブ（社内お知らせ等は準備中）",
    },
    {
      id: "android-info",
      title: "Android情報局",
      desc: "Google の Android アプリ開発（Android Studio・Kotlin / Jetpack Compose・Google Play Console・公開とテスト配布）の公式仕様に基づく技術解説・実務の流れはこちら！",
      icon: <Sparkles className="text-green-600" size={32} />,
      iconBg: "bg-green-50 border-green-100",
      href: "/android-info",
      badge: "🚧 工事中",
      badgeColor: "bg-green-100 text-green-700",
      tags: ["Android", "Google", "Kotlin", "Jetpack Compose", "Google Play"],
      highlights: "Google 公式ドキュメントに基づく Android 開発の入口・技術解説・公開と配布の実務ハブ（社内お知らせ等は準備中）",
    },
    {
      id: "github-info",
      title: "GitHub情報局",
      desc: "GitHub（GitHub Docs・Copilot・Actions・Codespaces・GitHub CLI・プルリクエストとレビュー・セキュリティ機能）の公式仕様に基づく技術解説・実務の流れはこちら！",
      icon: <Sparkles className="text-violet-600" size={32} />,
      iconBg: "bg-violet-50 border-violet-100",
      href: "/github-info",
      badge: "🚧 工事中",
      badgeColor: "bg-violet-100 text-violet-700",
      tags: ["GitHub", "Copilot", "Actions", "プルリクエスト", "セキュリティ"],
      highlights: "GitHub 公式ドキュメントに基づく GitHub の入口・技術解説・運用とセキュリティの実務ハブ（社内お知らせ等は準備中）",
    },
    {
      id: "ios-info",
      title: "iOS情報局",
      desc: "Apple の iOS アプリ開発（Xcode・Swift / SwiftUI・App Store Connect・審査と配布）の公式仕様に基づく技術解説・実務の流れはこちら！",
      icon: <Sparkles className="text-blue-600" size={32} />,
      iconBg: "bg-blue-50 border-blue-100",
      href: "/ios-info",
      badge: "🚧 工事中",
      badgeColor: "bg-blue-100 text-blue-700",
      tags: ["iOS", "Apple", "Xcode", "Swift", "SwiftUI"],
      highlights: "Apple 公式ドキュメントに基づく iOS 開発の入口・技術解説・申請と配布の実務ハブ（社内お知らせ等は準備中）",
    },
    {
      id: "shikaku-info",
      title: "資格情報局",
      desc: "法務・税務・財務・経理などの資格取得に向けた学習コンテンツと、各資格の公式試験情報・過去問題へのリンク集はこちら！",
      icon: <Sparkles className="text-emerald-600" size={32} />,
      iconBg: "bg-emerald-50 border-emerald-100",
      href: "/shikaku-info",
      badge: "🚧 工事中",
      badgeColor: "bg-emerald-100 text-emerald-700",
      tags: ["資格", "法務・税務", "財務・経理", "公式リンク集"],
      highlights: "実施団体の公式情報に基づく資格学習ハブ（学習コンテンツは準備中）",
    },
    {
      id: "aws-info",
      title: "AWS・クラウド情報局",
      desc: "CLF-C02・AIF-C01・SAA-C03・DVA-C03・SOA-C03・SAP-C03（AWS認定 全6資格）の要点整理・比較表・模擬試験！",
      icon: <Cloud className="text-cyan-600" size={32} />,
      iconBg: "bg-cyan-50 border-cyan-100",
      href: "/aws-info",
      badge: "🚧 工事中",
      badgeColor: "bg-cyan-100 text-cyan-700",
      tags: ["CLF-C02/AIF-C01", "SAA-C03/DVA-C03", "SOA-C03/SAP-C03", "比較表", "模擬試験"],
      highlights: "AWS 公式試験ガイドに基づく全6資格統合学習ハブ（社内利用ルール・相談窓口は準備中）",
    },
    {
      id: "gcp-info",
      title: "GCP・Google Cloud情報局",
      desc: "CDL・GAIL・ACE・ADP・PCA・PDE・PMLE・PCSE・PCDE・PCD・PCNE（Google Cloud 全11資格）の要点整理・比較表・模擬試験！",
      icon: <Cloud className="text-cyan-600" size={32} />,
      iconBg: "bg-cyan-50 border-cyan-100",
      href: "/gcp-info",
      badge: "🚧 工事中",
      badgeColor: "bg-cyan-100 text-cyan-700",
      tags: ["CDL/GAIL", "ACE/ADP", "Professional 7種"],
      highlights: "Google Cloud 公式試験ガイドに基づく全11資格統合学習ハブ（社内利用ルール等は準備中）",
    },
    {
      id: "azure-info",
      title: "Azure・Microsoft Azure情報局",
      desc: "AZ-900・AI-900・DP-900・SC-900・AZ-104・AI-103・AI-200・AZ-305（全8資格）の要点整理・比較表・模擬試験！",
      icon: <Cloud className="text-sky-600" size={32} />,
      iconBg: "bg-sky-50 border-sky-100",
      href: "/azure-info",
      badge: "🚧 工事中",
      badgeColor: "bg-sky-100 text-sky-700",
      tags: ["AZ-900/AI-900", "DP-900/SC-900", "AZ-104/AZ-305", "AI-103/AI-200"],
      highlights: "Microsoft Azure 公式試験ガイドに基づく全8資格統合学習ハブ（AI-103/AI-200は旧AI-102/AZ-204後継・社内利用ルール等は準備中）",
    },
    {
      id: "lpic-info",
      title: "LPIC・Linux情報局",
      desc: "LPIC-1（101/102）・LPIC-2（201/202）・LPIC-3（300/303/305/306）の要点整理・暗記カード・模擬試験！",
      icon: <Terminal className="text-indigo-600" size={32} />,
      iconBg: "bg-indigo-50 border-indigo-100",
      href: "/lpic-info",
      badge: "🚧 工事中",
      badgeColor: "bg-indigo-100 text-indigo-700",
      tags: ["LPIC-1", "LPIC-2", "LPIC-3", "Linux"],
      highlights: "LPIC-1 / LPIC-2 / LPIC-3 公式試験範囲に基づく学習ハブ（社内受験補助ルール等は準備中）",
    },
    {
      id: "ipa-info",
      title: "情報処理技術者試験情報局",
      desc: "IPA 全13区分（IP/SG/FE/AP〜高度9区分）の要点整理・暗記カード・模擬試験！",
      icon: <ScrollText className="text-indigo-600" size={32} />,
      iconBg: "bg-indigo-50 border-indigo-100",
      href: "/ipa-info",
      badge: "🚧 工事中",
      badgeColor: "bg-indigo-100 text-indigo-700",
      tags: ["全13区分", "IP/SG/FE/AP", "高度9区分"],
      highlights: "IPA 公式シラバスに基づく統合学習ハブ（社内受験補助ルール等は準備中）",
    },
    {
      id: "skills-hub",
      title: "社内Skillsカタログ",
      desc: "AI Park 実運用 Skills（4件）と仕組みガイド・SKILL.md テンプレートを掲載中（全社カタログ準備中）",
      icon: <Wrench className="text-purple-600" size={32} />,
      iconBg: "bg-purple-50 border-purple-100",
      href: "/skills-hub",
      badge: "🚧 工事中",
      badgeColor: "bg-amber-100 text-amber-800 font-bold",
      tags: ["実運用Skills", "作り方ガイド", "SKILL.md"],
      highlights: ".agents/skills/ の実在スキル 4 件・仕組み解説・テンプレート掲載（全社審査カタログは準備中）",
    },
    {
      id: "troubleshooting",
      title: "Windowsトラブル解決",
      desc: "PowerShell実行ポリシーやGit認証・Node環境のエラーを即時自己解決！",
      icon: <AlertTriangle className="text-rose-600" size={32} />,
      iconBg: "bg-rose-50 border-rose-100",
      href: "/troubleshooting",
      badge: "自己解決FAQ",
      badgeColor: "bg-rose-100 text-rose-700 font-bold",
      tags: ["PowerShell", "Git認証", "Node.js", "ワンクリックコピー"],
      highlights: "Windows開発環境で発生しやすいエラーの対処コマンド集と事前チェック",
    },
    {
      id: "gemini-stats",
      title: "Antigravity利用監視（Gemini利用率）",
      desc: "社内での Antigravity 利用状況・課金推移・90日無料トライアル残高の可視化ダッシュボード",
      icon: <BarChart3 className="text-emerald-600" size={32} />,
      iconBg: "bg-emerald-50 border-emerald-100",
      href: "/gemini-stats",
      badge: "β版",
      badgeColor: "bg-emerald-100 text-emerald-700 font-bold",
      tags: ["利用統計", "課金推移", "無料トライアル"],
      highlights: "社内 Google Cloud プロジェクトの自動同期データと日次利用トレンド",
    },
    {
      id: "study-archive",
      title: "AI勉強会アーカイブ",
      desc: "社内AI勉強会の録画動画・議事メモ・次回課題を確認したい方はこちら！",
      icon: <Video className="text-indigo-600" size={32} />,
      iconBg: "bg-indigo-50 border-indigo-100",
      href: "/study-archive",
      badge: "β版",
      badgeColor: "bg-emerald-100 text-emerald-800",
      tags: ["録画動画", "議事メモ", "次回課題", "社内限定"],
      highlights: "開催回ごとの録画動画・議事メモ（Google Workspace 限定共有）と次回課題ガイド",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "ツールの特徴と社内状況を確認",
      desc: "まずは「AIツール一覧（PoC中）」で、社内確認中のAIツール候補と特徴を確認します（業務利用前にはAI推進担当へご確認ください）。",
      linkText: "AIツール一覧を見る",
      href: "/tools",
    },
    {
      step: "02",
      title: "基礎知識とプロンプトを学ぶ",
      desc: "「教育用コンテンツ」や「プロンプト逆引きガイド」で効果的な指示の出し方を習得します。",
      linkText: "教育用コンテンツを見る",
      href: "/learning",
    },
    {
      step: "03",
      title: "他部署の事例を自分の業務に応用",
      desc: "「AI活用インタビュー」や「Subagents活用事例」を参考に、自分のタスクの自動化に挑戦しましょう。",
      linkText: "活用インタビューを見る",
      href: "/interviews",
    },
  ];

  return (
    <div className="flex-1 flex flex-col bg-slate-50/80 bg-grid-pattern min-h-screen">
      {/* 参考サイト風 ブルーヘッダー領域 */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-sky-950 to-indigo-950 text-white shadow-md border-b border-sky-900/40">
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 relative z-10">
          {/* ホームに戻るリンク */}
          <Link
            href="/"
            className="inline-flex items-center text-xs font-semibold text-sky-200 hover:text-white mb-6 group transition-colors"
          >
            <ArrowLeft
              size={14}
              className="mr-1.5 transition-transform group-hover:-translate-x-1"
            />
            AI Park ホームに戻る
          </Link>

          {/* 📖 タイトルバッジ */}
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 rounded-2xl bg-sky-500/20 backdrop-blur-md flex items-center justify-center border border-sky-400/30 shadow-inner text-cyan-300">
              <BookOpen size={30} />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                使い方・学び
              </h1>
              <p className="text-sm sm:text-base text-slate-300 mt-1 font-light">
                AIツールの基本操作から実務プロンプト・認定学習・勉強会アーカイブまで体系的に学べるナレッジハブ
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* メインコンテンツ領域 */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1 space-y-12">
        {/* ナレッジ・コンテンツ一覧 */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Sparkles className="text-sky-500" size={20} />
              ナレッジ・コンテンツ一覧
            </h2>
            <span className="text-xs text-slate-500 font-mono">Select any module to begin</span>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {mainHubCards.map((card) => (
              <TiltCard
                key={card.id}
                maxTilt={4}
                glareOpacity={0.08}
                className="rounded-2xl"
              >
                <SpotlightCard
                  spotlightColor="rgba(14, 165, 233, 0.14)"
                  className="bg-white border-slate-200/90 rounded-2xl"
                >
                  <Link
                    href={card.href}
                    onClick={() => playCyberClick()}
                    onMouseEnter={() => playCyberHover()}
                    className="group block p-6 transition-all duration-200 cursor-pointer"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="flex items-start sm:items-center space-x-4">
                        {/* アイコン */}
                        <div
                          className={`w-14 h-14 rounded-2xl border flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform ${card.iconBg}`}
                        >
                          {card.icon}
                        </div>

                        {/* タイトルと説明 */}
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 group-hover:text-sky-600 transition-colors tracking-tight">
                              {card.title}
                            </h3>
                            <span
                              className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${card.badgeColor}`}
                            >
                              {card.badge}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600 font-medium">
                            {card.desc}
                          </p>
                          <p className="text-xs text-slate-400 hidden sm:block">
                            {card.highlights}
                          </p>
                        </div>
                      </div>

                      {/* 右側アクション */}
                      <div className="flex items-center justify-between lg:justify-end gap-3 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                        <div className="flex flex-wrap gap-1.5">
                          {card.tags.map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="text-[11px] bg-slate-100 font-mono text-slate-600 px-2.5 py-0.5 rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                          <ChevronRight size={18} />
                        </div>
                      </div>
                    </div>
                  </Link>
                </SpotlightCard>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* 初めての方におすすめのステップ */}
        <section className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
          <div>
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2 mb-1 tracking-tight">
              <CheckCircle2 className="text-emerald-500" size={22} />
              はじめての社内AI活用 3ステップ
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-normal">
              AI Park を使って生成AIを実務に取り入れる際のおすすめ学習ステップです。
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {steps.map((item, idx) => (
              <TiltCard
                key={idx}
                maxTilt={6}
                glareOpacity={0.12}
                className="h-full rounded-2xl"
              >
                <SpotlightCard
                  spotlightColor="rgba(14, 165, 233, 0.15)"
                  className="bg-slate-50/70 border-slate-200/80 h-full rounded-2xl"
                >
                  <div className="p-5 flex flex-col justify-between h-full">
                    <div className="space-y-2">
                      <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-sky-100 text-sky-700 inline-block">
                        {item.step}
                      </span>
                      <h3 className="text-sm font-extrabold text-slate-900 tracking-tight">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed font-normal">
                        {item.desc}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-200/80">
                      <Link
                        href={item.href}
                        onClick={() => playCyberClick()}
                        onMouseEnter={() => playCyberHover()}
                        className="inline-flex items-center text-xs font-bold text-sky-600 hover:text-sky-700 group/lnk cursor-pointer"
                      >
                        <span>{item.linkText}</span>
                        <ChevronRight size={14} className="ml-1 group-hover/lnk:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </SpotlightCard>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* クイックツール・ガイドへの直接アクセス */}
        <TiltCard maxTilt={3} glareOpacity={0.06} className="rounded-3xl">
          <section
            onMouseEnter={() => playCyberHover()}
            className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-indigo-900/40"
          >
            <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 relative z-10">
              <div className="space-y-2 max-w-xl">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-semibold border border-cyan-400/30">
                  <Lightbulb size={14} />
                  <span>開発者 & 実務者向け便利リンク</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black tracking-tight">
                  日々の開発・業務を加速するリソース集
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                  導入ガイド・社内Skillsカタログ・Antigravity情報局へのショートカットです。
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 shrink-0">
                <Link
                  href="/guide#troubleshooting-board"
                  onClick={() => playCyberClick()}
                  onMouseEnter={() => playCyberHover()}
                  className="flex items-center justify-between gap-3 px-4 py-3 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-400/30 rounded-2xl text-xs font-bold text-amber-200 transition-all group/q active:scale-95 shadow-2xs"
                >
                  <span className="flex items-center gap-2">
                    <Terminal size={16} className="text-amber-300" />
                    Windows エラー解決早見表
                  </span>
                  <ChevronRight size={14} className="text-amber-400 group-hover/q:text-white group-hover/q:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/guide"
                  onClick={() => playCyberClick()}
                  onMouseEnter={() => playCyberHover()}
                  className="flex items-center justify-between gap-3 px-4 py-3 bg-white/5 hover:bg-white/15 border border-white/10 rounded-2xl text-xs font-bold text-white transition-all group/q active:scale-95 shadow-2xs"
                >
                  <span className="flex items-center gap-2">
                    <FileText size={16} className="text-sky-300" />
                    Antigravity 導入ガイド
                  </span>
                  <ChevronRight size={14} className="text-slate-400 group-hover/q:text-white group-hover/q:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/skills-hub"
                  onClick={() => playCyberClick()}
                  onMouseEnter={() => playCyberHover()}
                  className="flex items-center justify-between gap-3 px-4 py-3 bg-white/5 hover:bg-white/15 border border-white/10 rounded-2xl text-xs font-bold text-white transition-all group/q active:scale-95 shadow-2xs"
                >
                  <span className="flex items-center gap-2">
                    <Terminal size={16} className="text-emerald-300" />
                    社内Skillsカタログ
                  </span>
                  <ChevronRight size={14} className="text-slate-400 group-hover/q:text-white group-hover/q:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/antigravity-info"
                  onClick={() => playCyberClick()}
                  onMouseEnter={() => playCyberHover()}
                  className="flex items-center justify-between gap-3 px-4 py-3 bg-white/5 hover:bg-white/15 border border-white/10 rounded-2xl text-xs font-bold text-white transition-all group/q active:scale-95 shadow-2xs"
                >
                  <span className="flex items-center gap-2">
                    <Cloud size={16} className="text-cyan-300" />
                    Antigravity情報局
                  </span>
                  <ChevronRight size={14} className="text-slate-400 group-hover/q:text-white group-hover/q:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/claude-code-info"
                  onClick={() => playCyberClick()}
                  onMouseEnter={() => playCyberHover()}
                  className="flex items-center justify-between gap-3 px-4 py-3 bg-white/5 hover:bg-white/15 border border-white/10 rounded-2xl text-xs font-bold text-white transition-all group/q active:scale-95 shadow-2xs"
                >
                  <span className="flex items-center gap-2">
                    <Sparkles size={16} className="text-orange-300" />
                    Claude Code情報局
                  </span>
                  <ChevronRight size={14} className="text-slate-400 group-hover/q:text-white group-hover/q:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/muse-info"
                  onClick={() => playCyberClick()}
                  onMouseEnter={() => playCyberHover()}
                  className="flex items-center justify-between gap-3 px-4 py-3 bg-white/5 hover:bg-white/15 border border-white/10 rounded-2xl text-xs font-bold text-white transition-all group/q active:scale-95 shadow-2xs"
                >
                  <span className="flex items-center gap-2">
                    <Sparkles size={16} className="text-violet-300" />
                    Muse情報局
                  </span>
                  <ChevronRight size={14} className="text-slate-400 group-hover/q:text-white group-hover/q:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/codex-info"
                  onClick={() => playCyberClick()}
                  onMouseEnter={() => playCyberHover()}
                  className="flex items-center justify-between gap-3 px-4 py-3 bg-white/5 hover:bg-white/15 border border-white/10 rounded-2xl text-xs font-bold text-white transition-all group/q active:scale-95 shadow-2xs"
                >
                  <span className="flex items-center gap-2">
                    <Sparkles size={16} className="text-teal-300" />
                    Codex情報局
                  </span>
                  <ChevronRight size={14} className="text-slate-400 group-hover/q:text-white group-hover/q:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/android-info"
                  onClick={() => playCyberClick()}
                  onMouseEnter={() => playCyberHover()}
                  className="flex items-center justify-between gap-3 px-4 py-3 bg-white/5 hover:bg-white/15 border border-white/10 rounded-2xl text-xs font-bold text-white transition-all group/q active:scale-95 shadow-2xs"
                >
                  <span className="flex items-center gap-2">
                    <Sparkles size={16} className="text-green-300" />
                    Android情報局
                  </span>
                  <ChevronRight size={14} className="text-slate-400 group-hover/q:text-white group-hover/q:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/github-info"
                  onClick={() => playCyberClick()}
                  onMouseEnter={() => playCyberHover()}
                  className="flex items-center justify-between gap-3 px-4 py-3 bg-white/5 hover:bg-white/15 border border-white/10 rounded-2xl text-xs font-bold text-white transition-all group/q active:scale-95 shadow-2xs"
                >
                  <span className="flex items-center gap-2">
                    <Sparkles size={16} className="text-violet-300" />
                    GitHub情報局
                  </span>
                  <ChevronRight size={14} className="text-slate-400 group-hover/q:text-white group-hover/q:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/ios-info"
                  onClick={() => playCyberClick()}
                  onMouseEnter={() => playCyberHover()}
                  className="flex items-center justify-between gap-3 px-4 py-3 bg-white/5 hover:bg-white/15 border border-white/10 rounded-2xl text-xs font-bold text-white transition-all group/q active:scale-95 shadow-2xs"
                >
                  <span className="flex items-center gap-2">
                    <Sparkles size={16} className="text-blue-300" />
                    iOS情報局
                  </span>
                  <ChevronRight size={14} className="text-slate-400 group-hover/q:text-white group-hover/q:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/shikaku-info"
                  onClick={() => playCyberClick()}
                  onMouseEnter={() => playCyberHover()}
                  className="flex items-center justify-between gap-3 px-4 py-3 bg-white/5 hover:bg-white/15 border border-white/10 rounded-2xl text-xs font-bold text-white transition-all group/q active:scale-95 shadow-2xs"
                >
                  <span className="flex items-center gap-2">
                    <Sparkles size={16} className="text-emerald-300" />
                    資格情報局
                  </span>
                  <ChevronRight size={14} className="text-slate-400 group-hover/q:text-white group-hover/q:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/contact"
                  onClick={() => playCyberClick()}
                  onMouseEnter={() => playCyberHover()}
                  className="flex items-center justify-between gap-3 px-4 py-3 bg-white/5 hover:bg-white/15 border border-white/10 rounded-2xl text-xs font-bold text-white transition-all group/q active:scale-95 shadow-2xs"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle size={16} className="text-amber-300" />
                    AI推進担当へのお問い合わせ
                  </span>
                  <ChevronRight size={14} className="text-slate-400 group-hover/q:text-white group-hover/q:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </section>
        </TiltCard>
      </div>
    </div>
  );
}
