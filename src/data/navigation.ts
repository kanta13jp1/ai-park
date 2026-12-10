export interface NavItem {
  name: string;
  href: string;
  icon?: string;
  badge?: string;
  isExternal?: boolean;
}

export interface NavSection {
  title?: string;
  href?: string;
  items: NavItem[];
}

export const navigationSections: NavSection[] = [
  {
    items: [
      { name: "ホーム", href: "/" },
      { name: "最新AIニュース", href: "/news", icon: "📰", badge: "NEW" },
      { name: "開発ロードマップ", href: "/roadmap", icon: "🗺️", badge: "進行中" }
    ]
  },
  {
    title: "■ 使い方・学び",
    href: "/how-to",
    items: [
      { name: "AIツール一覧", href: "/tools", icon: "🤖", badge: "🧪 PoC中" },
      { name: "Antigravity導入ガイド", href: "/guide", icon: "📖", badge: "必読" },
      { name: "Antigravity Academy", href: "/academy", icon: "🎓", badge: "おすすめ" },
      { name: "教育用コンテンツ", href: "/learning", icon: "✍️" },
      { name: "AI活用インタビュー", href: "/interviews", icon: "🎙️", badge: "📋 準備中" },
      { name: "Antigravity情報局", href: "/antigravity-info", icon: "💡", badge: "🚧 工事中" },
      { name: "Claude Code情報局", href: "/claude-code-info", icon: "🧡", badge: "🚧 工事中" },
      { name: "Muse情報局", href: "/muse-info", icon: "✨", badge: "🚧 工事中" },
      { name: "Codex情報局", href: "/codex-info", icon: "🤖", badge: "🚧 工事中" },
      { name: "Android情報局", href: "/android-info", icon: "🟢", badge: "🚧 工事中" },
      { name: "iOS情報局", href: "/ios-info", icon: "📱", badge: "🚧 工事中" },
      { name: "GitHub情報局", href: "/github-info", icon: "🐙", badge: "🚧 工事中" },
      { name: "資格情報局", href: "/shikaku-info", icon: "📚", badge: "🚧 工事中" },
      { name: "AWS・クラウド情報局", href: "/aws-info", icon: "☁️", badge: "🚧 工事中" },
      { name: "GCP情報局", href: "/gcp-info", icon: "🌐", badge: "🚧 工事中" },
      { name: "Azure情報局", href: "/azure-info", icon: "🔷", badge: "🚧 工事中" },
      { name: "LPIC・Linux情報局", href: "/lpic-info", icon: "🐧", badge: "🚧 工事中" },
      { name: "情報処理試験 (IPA)", href: "/ipa-info", icon: "📜", badge: "🚧 工事中" },
      { name: "社内Skillsカタログ", href: "/skills-hub", icon: "🛠️", badge: "🚧 工事中" },
    ]
  },
  {
    title: "🖥️ エージェント・ツール",
    href: "/agent-tools",
    items: [
      { name: "社内AIプロジェクト一覧", href: "/ai-projects", icon: "🏢", badge: "β版" },
      { name: "アイデア宣言ボード", href: "/idea-board", icon: "💡", badge: "β版" },
      { name: "MCP連携ハブ", href: "/mcp-hub", icon: "🔌", badge: "🚧 工事中" },
      { name: "Subagents活用事例", href: "/agent-cases", icon: "🟣", badge: "🚧 工事中" },
      { name: "社内AI活用状況", href: "/adoption", icon: "👀", badge: "🚧 工事中" },
      { name: "Antigravity利用監視", href: "/gemini-stats", icon: "📊", badge: "β版" },
      { name: "AI Tools Hub", href: "/tools-hub", icon: "📍", badge: "🚧 工事中" },
      { name: "Nano Banana 3 パララックス", href: "/nano-banana-parallax", icon: "🍌", badge: "🧪 PoC中" },
    ]
  },
  {
    title: "🗨️ コミュニティ",
    items: [
      { name: "AIアンバサダー", href: "/ambassadors", icon: "🤝", badge: "📋 準備中" },
      { name: "AI Park カレンダー", href: "/calendar", icon: "🗓️", badge: "β版" },
      { name: "AI勉強会アーカイブ", href: "/study-archive", icon: "🎥", badge: "β版" },
      { name: "ご意見・改善ToDo", href: "/feedback-todo", icon: "📋", badge: "β版" },
      { name: "UAT品質ゲート管理", href: "/preflight", icon: "🛡️", badge: "推進専用" },
    ]
  },
  {
    items: [
      { name: "お問い合わせ", href: "/contact" },
      { name: "AIガバナンス(🌐リンク)", href: "https://antigravity.google/docs/permissions", isExternal: true },
    ]
  }
];
