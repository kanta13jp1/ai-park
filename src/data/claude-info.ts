// Claude情報局のコンテンツデータ
// 出どころ: Anthropic 公式ドキュメント・公式製品ページ（いずれも 2026-11-29 に GET で
// 最終遷移先 URL・HTTP 200・ページタイトルを実測確認済み）。
// - モデル名・API ID・コンテキストウィンドウ・最大出力・API 料金:
//   Claude Platform Docs「Models overview」https://platform.claude.com/docs/en/models/overview
// - Muse のサーフェス・連携・コマンド・運用:
//   Claude Code Docs https://code.claude.com/docs/en/overview ほか各ページ（個別の docUrl 参照）
// - CLAUDE.md / メモリ / ルール: https://code.claude.com/docs/en/memory
// - サブエージェント: https://code.claude.com/docs/en/sub-agents
// - MCP: https://code.claude.com/docs/en/mcp
// - 設定ファイルとスコープ: https://code.claude.com/docs/en/settings
// ※ 架空の社内制度・数値・事例は記載せず、公式仕様に基づく機能解説と汎用的な実務実行例のみを掲載しています。

export type ProductId = "chat" | "code" | "platform" | "mcp";

export interface ClaudeProduct {
  id: ProductId;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  highlights: string[];
  recommendedFor: string;
  docUrl: string;
}

export type FeatureCategory =
  | "すべて"
  | "製品・モデル"
  | "Muse"
  | "カスタマイズ・連携"
  | "セキュリティ・権限";

export interface ClaudeFeature {
  id: string;
  category: Exclude<FeatureCategory, "すべて">;
  name: string;
  shortcutOrSyntax?: string;
  summary: string;
  details: string[];
  practicalTip: string;
  docUrl: string;
}

export interface ClaudeModel {
  id: string;
  name: string;
  apiId: string;
  positioning: string;
  speedLabel: string;
  contextWindow: string;
  maxOutput: string;
  priceInput: string;
  priceOutput: string;
  docUrl: string;
}

export interface UsageComparisonRow {
  surface: string;
  entryPoint: string;
  scope: string;
  bestUseCase: string;
}

export type ExampleCategory =
  | "すべて"
  | "調査・設計"
  | "実装・リファクタ"
  | "テスト・レビュー"
  | "自動化・標準化";

export interface PracticalExample {
  id: string;
  category: Exclude<ExampleCategory, "すべて">;
  title: string;
  scene: string;
  usedFeatures: string[];
  prompt: string;
  workflowSteps: string[];
  checkPoints: string[];
}

export interface CommandItem {
  surface: "CLI（シェル）" | "セッション（スラッシュコマンド）";
  keysOrCommand: string;
  action: string;
  notes: string;
}

export interface ConfigTemplate {
  id: string;
  title: string;
  filePath: string;
  description: string;
  code: string;
}

export interface FaqItem {
  id: string;
  category: "基本・環境" | "操作・カスタマイズ" | "セキュリティ・設定";
  question: string;
  answer: string;
}

export const officialDocLinks = [
  { label: "Claude 製品概要", href: "https://claude.com/product/overview" },
  { label: "Muse 製品ページ", href: "https://claude.com/product/claude-code" },
  { label: "料金プラン", href: "https://claude.com/pricing" },
  { label: "Claude Platform（API）", href: "https://claude.com/platform/api" },
  { label: "モデル概要", href: "https://platform.claude.com/docs/en/models/overview" },
  { label: "API 概要", href: "https://platform.claude.com/docs/en/api/overview" },
  { label: "プロンプトエンジニアリング", href: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview" },
  { label: "プラットフォーム リリースノート", href: "https://platform.claude.com/docs/en/release-notes/overview" },
  { label: "Muse ドキュメント", href: "https://code.claude.com/docs/en/overview" },
  { label: "Muse クイックスタート", href: "https://code.claude.com/docs/en/quickstart" },
  { label: "Muse ベストプラクティス", href: "https://code.claude.com/docs/en/best-practices" },
  { label: "ヘルプセンター", href: "https://support.claude.com/en/" },
];

export const claudeProducts: ClaudeProduct[] = [
  {
    id: "chat",
    name: "Claude（チャット）",
    badge: "対話型アシスタント",
    tagline: "仕事のための AI アシスタント",
    description:
      "ブラウザやアプリから対話形式で使う Claude 本体。文章作成・要約・調査の下調べなど日常業務の相談相手として利用します。現行モデルはテキスト・画像入力、テキスト出力、多言語対応、ビジョン、ツール使用に対応しています（公式モデル概要ページ記載）。",
    highlights: [
      "テキスト・画像を入力して対話形式で作業を依頼",
      "資料の下書き・要約・翻訳・アイデア出しなど汎用業務に対応",
      "プランと料金は公式の料金プランページで確認可能",
    ],
    recommendedFor: "文章作成、要約、調査の下調べ、日常業務の相談",
    docUrl: "https://claude.com/product/overview",
  },
  {
    id: "code",
    name: "Muse",
    badge: "エージェント型コーディング支援",
    tagline: "コードベース全体を読み、編集し、コマンドを実行するコーディングエージェント",
    description:
      "コードベース全体を理解し、複数ファイルやツールをまたいで機能実装・バグ修正・開発タスクの自動化を行うエージェント型コーディングツール。ターミナル CLI、VS Code / JetBrains の IDE 拡張、デスクトップアプリ、Web の各サーフェスから同じエンジンを利用できます。",
    highlights: [
      "ターミナル・IDE・デスクトップ・Web で CLAUDE.md・設定・MCP サーバーを共通利用",
      "ファイル編集とコマンド実行を伴う多段階タスクを自律的に遂行",
      "GitHub Actions などの CI/CD やコードレビューとの連携にも対応",
    ],
    recommendedFor: "機能実装、バグ修正、テスト実行、コードベース調査",
    docUrl: "https://code.claude.com/docs/en/overview",
  },
  {
    id: "platform",
    name: "Claude Platform（API）",
    badge: "開発者向け API",
    tagline: "Claude を自社アプリ・サービスに組み込む開発者プラットフォーム",
    description:
      "API 経由で Claude のモデルを自社プロダクトに組み込むための開発者プラットフォーム。モデル一覧や能力（コンテキストウィンドウ、最大出力、対応機能）は Models API でプログラムから取得でき、料金はモデルごとのトークン単価制です。",
    highlights: [
      "Messages API で対話・ツール使用をアプリに組み込み",
      "Models API でモデルの能力と上限をプログラムから取得可能",
      "プロンプトエンジニアリングの公式ガイドとリリースノートを提供",
    ],
    recommendedFor: "自社サービスへの AI 機能組み込み、業務システム連携",
    docUrl: "https://claude.com/platform/api",
  },
  {
    id: "mcp",
    name: "MCP（Model Context Protocol）",
    badge: "オープン標準プロトコル",
    tagline: "AI アプリと外部ツール・データソースをつなぐ共通規格",
    description:
      "AI ツール連携のためのオープンソース標準プロトコル。MCP サーバーを接続すると、Claude Code から課題管理・監視ダッシュボード・データベースなどの外部ツールやデータソースへ直接アクセスできるようになります。",
    highlights: [
      "リモート HTTP サーバー / ローカル stdio サーバーなど複数の接続方式",
      "`claude mcp add` で追加し、`/mcp` で接続状態を確認",
      "プロジェクト共有の設定は `.mcp.json` に記述し、利用には承認が必要",
    ],
    recommendedFor: "外部ツール・DB・API と連携した開発作業の効率化",
    docUrl: "https://code.claude.com/docs/en/mcp",
  },
];

// 出どころ: Claude Platform Docs「Models overview」（2026-11-29 実測）
// 料金は API 利用時の 100 万トークンあたり単価（米ドル）。プラン料金とは別体系です。
export const claudeModels: ClaudeModel[] = [
  {
    id: "fable-5-2",
    name: "Claude Fable 5.2",
    apiId: "claude-fable-5-2",
    positioning: "高度な推論と、長時間にわたるエージェント作業向け",
    speedLabel: "Moderate",
    contextWindow: "1M tokens",
    maxOutput: "128K tokens",
    priceInput: "$8",
    priceOutput: "$40",
    docUrl: "https://platform.claude.com/docs/en/models/overview",
  },
  {
    id: "opus-5-5",
    name: "Claude Opus 5.5",
    apiId: "claude-opus-5-5",
    positioning: "長時間のエージェント型コーディングとナレッジワーク向け。公式ドキュメントでは、迷った場合の出発点として案内されているモデル",
    speedLabel: "Moderate",
    contextWindow: "1M tokens",
    maxOutput: "128K tokens",
    priceInput: "$4",
    priceOutput: "$20",
    docUrl: "https://platform.claude.com/docs/en/models/overview",
  },
  {
    id: "sonnet-5-5",
    name: "Claude Sonnet 5.5",
    apiId: "claude-sonnet-5-5",
    positioning: "速度と知能の組み合わせが最も良いモデル",
    speedLabel: "Fast",
    contextWindow: "1M tokens",
    maxOutput: "128K tokens",
    priceInput: "$2",
    priceOutput: "$10",
    docUrl: "https://platform.claude.com/docs/en/models/overview",
  },
  {
    id: "haiku-5-5",
    name: "Claude Haiku 5.5",
    apiId: "claude-haiku-5-5",
    positioning: "分類・抽出・ルーティングなど、大量処理と低遅延が求められるタスク向け",
    speedLabel: "Fastest",
    contextWindow: "1M tokens",
    maxOutput: "128K tokens",
    priceInput: "From $0.10",
    priceOutput: "From $0.50",
    docUrl: "https://platform.claude.com/docs/en/models/overview",
  },
];

export const claudeFeatures: ClaudeFeature[] = [
  {
    id: "model-selection",
    category: "製品・モデル",
    name: "モデル選択とモデル ID",
    summary:
      "現行の最新モデルは Fable 5.2 / Opus 5.5 / Sonnet 5.5 / Haiku 5.5 の 4 種で、いずれもコンテキストウィンドウ 1M トークン・最大出力 128K トークンに対応します（公式モデル概要ページ記載）。",
    details: [
      "迷った場合は Opus 5.5 から始めるのが公式ドキュメントの案内",
      "API ではモデル ID（例: `claude-opus-5-5`）を指定して利用",
      "Models API で各モデルの能力・上限をプログラムから取得可能",
    ],
    practicalTip:
      "日常のコーディングは Opus 5.5 / Sonnet 5.5、分類・抽出のような大量処理は Haiku 5.5 と使い分けるとコストと速度のバランスが取れます。",
    docUrl: "https://platform.claude.com/docs/en/models/overview",
  },
  {
    id: "tool-use",
    category: "製品・モデル",
    name: "ツール使用（Tool Use）",
    summary:
      "API 経由で独自ツールを定義し、Claude に呼び出させる仕組みです。現行モデルはいずれもツール使用に対応しています。",
    details: [
      "自社システムの関数や API をツールとして定義し、Claude が必要に応じて呼び出し",
      "Web 検索やコード実行などのサーバーツールも利用可能（モデル・組織設定により可否あり）",
      "モデルごとの対応状況は Models API の capabilities で確認可能",
    ],
    practicalTip:
      "ツール定義の説明文は、Claude が呼び出し判断に使うため、用途と引数の意味を具体的に書くことが重要です。",
    docUrl: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview",
  },
  {
    id: "prompt-engineering",
    category: "製品・モデル",
    name: "プロンプトエンジニアリング",
    summary:
      "Claude から安定した出力を得るための公式ガイドです。基本原則からモデル別の指針までが公式ドキュメントに体系化されています。",
    details: [
      "公式のプロンプトエンジニアリング概要とベストプラクティスを参照可能",
      "出力の長さや形式はプロンプト側の指示で調整するのが公式の案内",
      "モデル移行時はモデル別のプロンプティング指針もあわせて確認",
    ],
    practicalTip:
      "期待する出力形式・長さ・前提条件を最初から明示すると、手戻りの少ない応答が得られます。",
    docUrl: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview",
  },
  {
    id: "slash-commands",
    category: "Muse",
    name: "スラッシュコマンド",
    shortcutOrSyntax: "入力欄で `/` を入力して一覧表示",
    summary:
      "セッション内からモデル切替・権限管理・コンテキスト整理・レビューなどを実行するコマンド群です。コマンド名に続けたテキストは引数として渡されます。",
    details: [
      "`/plan` で大きな変更の前にプランモードへ切り替え",
      "`/model` と `/effort` でモデルと思考の深さを調整",
      "`/context` で使用状況を確認し、`/compact` で要約して空きを確保",
    ],
    practicalTip:
      "作業の節目（着手前・出荷前・セッション切替時）で使うコマンドを覚えると、セッション運用が安定します。早見表はリファレンスタブにまとめています。",
    docUrl: "https://code.claude.com/docs/en/commands",
  },
  {
    id: "subagents",
    category: "Muse",
    name: "サブエージェント",
    summary:
      "特定タスク専用の AI アシスタントを分離したコンテキストで動かす仕組みです。調査やログ解析のような副次タスクを任せることで、メインの会話のコンテキストを節約できます。",
    details: [
      "専用のシステムプロンプト・ツール制限・権限を個別に設定可能",
      "組み込みの Explore（調査）/ Plan（計画）/ general-purpose が既定で利用可能",
      "カスタム定義は `.claude/agents/`（プロジェクト）や `~/.claude/agents/`（個人）に Markdown + YAML フロントマターで配置",
      "コスト重視のタスクは Haiku など低コストモデルへ割り当て可能",
    ],
    practicalTip:
      "サブエージェントの description は委任判断に使われるため、短く具体的に書くことが公式ドキュメントでも推奨されています。",
    docUrl: "https://code.claude.com/docs/en/sub-agents",
  },
  {
    id: "session-management",
    category: "Muse",
    name: "セッション管理と巻き戻し",
    summary:
      "会話とコードの状態を管理するコマンド群です。タスクごとにセッションを分け、必要に応じて過去の状態へ戻れます。",
    details: [
      "`/clear` でプロジェクトメモリを保持したまま新しい会話を開始",
      "`/resume` で過去の会話を再開、`/branch` で会話を分岐して別方向を試行",
      "`/rewind` でコードと会話をチェックポイントまで巻き戻し",
      "`/doctor` でインストールや設定の問題を診断",
    ],
    practicalTip:
      "タスクが変わったら `/clear` で区切ると、前の文脈に引きずられない安定した応答になります。",
    docUrl: "https://code.claude.com/docs/en/commands",
  },
  {
    id: "claude-md-memory",
    category: "カスタマイズ・連携",
    name: "CLAUDE.md とメモリ",
    summary:
      "プロジェクトや個人の指示を Markdown ファイルに書いて、セッションをまたいで Claude に保持させる仕組みです。セッション開始時に自動で読み込まれます。",
    details: [
      "配置場所: プロジェクト直下の `./CLAUDE.md`、個人用の `~/.claude/CLAUDE.md`、個人×プロジェクト用の `./CLAUDE.local.md` など",
      "`/init` で雛形を生成し、`/memory` で編集",
      "リポジトリの `AGENTS.md` を CLAUDE.md の代わりに読み込むことも可能",
      "`.claude/rules/` にパス範囲付きルールを置くと、対象ファイル作業時のみ読み込み",
      "Claude 自身が学習を書き留める Auto memory も利用可能",
    ],
    practicalTip:
      "公式ドキュメントでは 1 ファイル 200 行以内を目安に、検証できる具体的な指示（例: コミット前にテストを実行）を書くことが推奨されています。",
    docUrl: "https://code.claude.com/docs/en/memory",
  },
  {
    id: "skills",
    category: "カスタマイズ・連携",
    name: "Skills（スキル）",
    summary:
      "定型手順や専門知識をパッケージ化し、必要なときに Claude が読み込んで使う拡張の仕組みです。独自のスラッシュコマンド的な呼び出しも Skills で定義します。",
    details: [
      "手順を Markdown で記述し、タスクに応じてオンデマンドで読み込み",
      "入力欄で複数の Skill を連結して呼び出すことも可能",
      "プロジェクト共有と個人利用の両方に対応",
    ],
    practicalTip:
      "CLAUDE.md に常時書くほどではない多手順の作業は、Skill に切り出すとコンテキストを節約できます。",
    docUrl: "https://code.claude.com/docs/en/skills",
  },
  {
    id: "mcp-integration",
    category: "カスタマイズ・連携",
    name: "MCP 連携",
    summary:
      "Model Context Protocol の MCP サーバーを接続し、外部ツール・データベース・API へ Claude Code から直接アクセスする仕組みです。",
    details: [
      "課題管理、監視ダッシュボード、データベースなどをチャットへの貼り付けなしで参照・操作",
      "接続方式はリモート HTTP（推奨）/ SSE / WebSocket / ローカル stdio",
      "`claude mcp add` で追加、`/mcp` で状態確認、プロジェクト共有は `.mcp.json`（承認制）",
    ],
    practicalTip:
      "データをチャットに貼り付けて作業することが増えたら、そのツール用の MCP サーバー接続を検討するのが公式ドキュメントの案内です。",
    docUrl: "https://code.claude.com/docs/en/mcp",
  },
  {
    id: "hooks",
    category: "カスタマイズ・連携",
    name: "Hooks（フック）",
    summary:
      "Claude Code のライフサイクルの特定タイミングで、あらかじめ定義した処理を自動実行する仕組みです。",
    details: [
      "ツール実行前後などのタイミングでコマンド等を自動実行",
      "PreToolUse フックを使えば、Claude の判断によらず特定の操作をブロック可能（公式メモリドキュメント記載）",
      "設定は settings ファイルに記述し、プロジェクト共有も可能",
    ],
    practicalTip:
      "「必ず守らせたい」制約は CLAUDE.md の文章ではなく、Hooks のような強制力のある仕組みで担保するのが確実です。",
    docUrl: "https://code.claude.com/docs/en/hooks",
  },
  {
    id: "permissions",
    category: "セキュリティ・権限",
    name: "権限管理（Permissions）",
    shortcutOrSyntax: "/permissions",
    summary:
      "Claude Code が確認なしで実行できる操作を、allow / ask / deny ルールで制御する仕組みです。",
    details: [
      "ツールごとに許可・確認・拒否のルールを設定ファイルへ記述",
      "権限モード（default / acceptEdits / plan / bypassPermissions など）でセッション全体の挙動を切替",
      "サブエージェントごとに権限モードやツール制限を分離可能",
    ],
    practicalTip:
      "日常的に使う安全なコマンドだけ allow に登録し、破壊的操作は deny または ask のままにすると、速度と安全のバランスが取れます。",
    docUrl: "https://code.claude.com/docs/en/permissions",
  },
  {
    id: "settings",
    category: "セキュリティ・権限",
    name: "設定ファイルと優先順位",
    summary:
      "Muse の挙動は JSON の設定ファイルで管理します。適用範囲の異なる複数のファイルがあり、組織のマネージド設定が最優先されます。",
    details: [
      "ユーザー設定 `~/.claude/settings.json`（全プロジェクト共通の個人設定）",
      "プロジェクト共有 `.claude/settings.json`（バージョン管理してチームで共有）",
      "プロジェクトローカル `.claude/settings.local.json`（個人用。Git 対象外）",
      "組織のマネージド設定は個人設定で上書き不可",
      "`/config` で対話的に変更、`/status` で適用中の設定ソースを確認",
    ],
    practicalTip:
      "チーム共通の権限やフックは `.claude/settings.json` にコミットし、個人の例外は `.claude/settings.local.json` に分けるのが公式ドキュメントの案内です。",
    docUrl: "https://code.claude.com/docs/en/settings",
  },
];

export const usageComparison: UsageComparisonRow[] = [
  {
    surface: "Claude（チャット）",
    entryPoint: "ブラウザ / アプリ",
    scope: "対話・資料・調査",
    bestUseCase: "文章作成、要約、調べ物などの日常業務",
  },
  {
    surface: "Muse（ターミナル）",
    entryPoint: "ターミナルで `claude` 実行",
    scope: "リポジトリ全体・コマンド実行",
    bestUseCase: "機能実装、バグ修正、テスト実行、コードベース調査",
  },
  {
    surface: "Muse（IDE 拡張）",
    entryPoint: "VS Code / JetBrains",
    scope: "編集中のプロジェクト",
    bestUseCase: "エディタと行き来しながら進めるコーディング",
  },
  {
    surface: "Muse（Web / デスクトップ）",
    entryPoint: "デスクトップアプリ / Web",
    scope: "セッションの継続・リモート実行",
    bestUseCase: "別デバイスからのローカルセッション継続（Remote Control）やクラウド実行",
  },
  {
    surface: "Claude Platform（API）",
    entryPoint: "HTTP API",
    scope: "自社アプリ・サービスへの組み込み",
    bestUseCase: "プロダクトへの AI 機能組み込み、バッチ処理",
  },
  {
    surface: "MCP 連携",
    entryPoint: "`claude mcp add` / `.mcp.json`",
    scope: "外部ツール・DB・API",
    bestUseCase: "課題管理や監視データと連携した開発作業",
  },
];

export const practicalExamples: PracticalExample[] = [
  {
    id: "ex-codebase-research",
    category: "調査・設計",
    title: "コードベースの調査をサブエージェントに任せる",
    scene: "大きなリポジトリの構成や特定機能の実装場所を把握したいとき、メインの会話を調査結果で埋めずに要約だけ受け取ります。",
    usedFeatures: ["サブエージェント", "CLAUDE.md"],
    prompt:
      "このリポジトリの認証まわりの実装を調査して、関係するファイルと処理の流れを要約してください。ファイルの変更は加えないでください。",
    workflowSteps: [
      "調査タスクがサブエージェント（Explore）に委任され、専用コンテキストで検索・分析が進む",
      "メインの会話には要約結果だけが返る",
      "要約をもとに、実装や改修の方針をメインの会話で検討する",
    ],
    checkPoints: [
      "調査フェーズではファイルを変更しないよう明示したか",
      "要約の根拠ファイルが示されているか",
    ],
  },
  {
    id: "ex-bugfix-with-tests",
    category: "実装・リファクタ",
    title: "バグ修正からテスト実行までを通す",
    scene: "失敗しているテストや報告された不具合について、原因特定から修正、検証までを一連で依頼します。",
    usedFeatures: ["Muse", "スラッシュコマンド"],
    prompt:
      "テストが失敗している原因を特定して修正し、関連するテストが通ることを確認してください。変更点は最後に要約してください。",
    workflowSteps: [
      "失敗テストを再現し、関係コードを読んで原因を特定",
      "最小限の修正を加え、関連テストを再実行して通過を確認",
      "`/diff` で変更差分を確認してからコミット判断",
    ],
    checkPoints: [
      "修正範囲が原因箇所に限定されているか",
      "テストの通過を実際に確認したか（未確認のまま完了扱いにしない）",
    ],
  },
  {
    id: "ex-init-claude-md",
    category: "自動化・標準化",
    title: "/init で CLAUDE.md を用意する",
    scene: "新しく参加したリポジトリで、ビルド手順や規約を毎回説明しなくて済むよう、プロジェクト指示ファイルを用意します。",
    usedFeatures: ["CLAUDE.md とメモリ", "/init", "/memory"],
    prompt: "/init",
    workflowSteps: [
      "`/init` を実行し、リポジトリに合った CLAUDE.md の雛形を生成",
      "生成内容を確認し、ビルド・テストコマンドや規約が実態と合っているか点検",
      "`/memory` で不足している指示（検証コマンド、構成の要点）を追記",
    ],
    checkPoints: [
      "雛形の内容がリポジトリの実態と一致しているか",
      "指示が検証できる具体性で書かれているか（曖昧な表現を残していないか）",
    ],
  },
  {
    id: "ex-plan-large-change",
    category: "調査・設計",
    title: "プランモードで大きめの改修計画を先に固める",
    scene: "複数ファイルにまたがる改修では、いきなり実装に入らず計画をレビューしてから着手し、手戻りを防ぎます。",
    usedFeatures: ["プランモード", "/plan", "サブエージェント"],
    prompt:
      "/plan を使って、決済まわりのエラーハンドリングを統一する改修計画を作成してください。対象ファイル、変更方針、検証手順を含めてください。",
    workflowSteps: [
      "`/plan` でプランモードに切り替え、調査と計画作成を依頼",
      "提示された計画をレビューし、対象範囲や順序を調整",
      "承認後に実装へ進み、計画との差分を確認しながら進捗を追う",
    ],
    checkPoints: [
      "計画に対象ファイルと検証手順が含まれているか",
      "承認前に実装が始まっていないか",
    ],
  },
  {
    id: "ex-code-review",
    category: "テスト・レビュー",
    title: "/code-review で出荷前の差分レビュー",
    scene: "コミットや PR の前に、変更差分の正確性バグやセキュリティ上の問題を機械的に洗い出します。",
    usedFeatures: ["/code-review", "/security-review", "/diff"],
    prompt: "/code-review",
    workflowSteps: [
      "`/diff` で自分の変更差分の全体像を確認",
      "`/code-review` で正確性バグのレビューを実行（`--fix` で指摘の適用も可能）",
      "必要に応じて `/security-review` で脆弱性観点もチェック",
    ],
    checkPoints: [
      "指摘事項を鵜呑みにせず、実コードで裏取りしたか",
      "レビュー対象の差分範囲が意図どおりか",
    ],
  },
  {
    id: "ex-custom-subagent",
    category: "テスト・レビュー",
    title: "レビュー専用サブエージェントを定義する",
    scene: "毎回同じ観点でレビューさせたい場合、専用のサブエージェントをファイルとして定義し、チームで再利用します。",
    usedFeatures: ["サブエージェント", ".claude/agents/"],
    prompt:
      ".claude/agents に、コードの正確性とプロジェクト規約への準拠をレビューする専用サブエージェントを作成してください。コードの変更は行わず、報告のみを行う設定にしてください。",
    workflowSteps: [
      "サブエージェント定義（Markdown + YAML フロントマター）が `.claude/agents/` に作成される",
      "ツール制限（読み取り中心）と権限モードが定義に含まれているか確認",
      "実際の差分でレビューを試行し、報告形式を調整",
    ],
    checkPoints: [
      "description が委任判断に使える具体性で書かれているか",
      "変更系ツールが許可されていないか（報告専用の担保）",
    ],
  },
];

// 出どころ: Claude Code Docs「Commands」https://code.claude.com/docs/en/commands、
// 「Overview」https://code.claude.com/docs/en/overview、「MCP」https://code.claude.com/docs/en/mcp
export const claudeCommands: CommandItem[] = [
  {
    surface: "CLI（シェル）",
    keysOrCommand: "claude",
    action: "対話セッションを開始",
    notes: "プロジェクトのディレクトリで実行。初回はログインを求められる",
  },
  {
    surface: "CLI（シェル）",
    keysOrCommand: "claude --version",
    action: "インストール済みバージョンを表示",
    notes: "導入直後の疎通確認に使う（公式 Overview 記載）",
  },
  {
    surface: "CLI（シェル）",
    keysOrCommand: "claude mcp add --transport http <name> <url>",
    action: "リモート MCP サーバーを追加",
    notes: "HTTP は推奨トランスポート。ローカル stdio はコマンドを `--` の後ろに続ける",
  },
  {
    surface: "CLI（シェル）",
    keysOrCommand: "claude mcp list",
    action: "MCP サーバーの一覧と接続状態を表示",
    notes: "Connected / Needs authentication / Failed to connect などの状態が表示される",
  },
  {
    surface: "CLI（シェル）",
    keysOrCommand: "claude agents",
    action: "バックグラウンドセッションを監視",
    notes: "`/background` で切り離したセッションの確認に使う",
  },
  {
    surface: "セッション（スラッシュコマンド）",
    keysOrCommand: "/init",
    action: "CLAUDE.md の雛形を生成",
    notes: "新規リポジトリでの初回セットアップに",
  },
  {
    surface: "セッション（スラッシュコマンド）",
    keysOrCommand: "/memory",
    action: "メモリ（CLAUDE.md 等）を編集",
    notes: "プロジェクト指示の調整に使う",
  },
  {
    surface: "セッション（スラッシュコマンド）",
    keysOrCommand: "/mcp",
    action: "MCP サーバーの設定・状態を確認",
    notes: "プロジェクトに必要なサーバーのセットアップ確認",
  },
  {
    surface: "セッション（スラッシュコマンド）",
    keysOrCommand: "/permissions",
    action: "承認ルール（権限）を設定",
    notes: "確認なしで実行できる操作の範囲を調整",
  },
  {
    surface: "セッション（スラッシュコマンド）",
    keysOrCommand: "/plan",
    action: "プランモードに切り替え",
    notes: "大きな変更の前に計画を作成・レビューする",
  },
  {
    surface: "セッション（スラッシュコマンド）",
    keysOrCommand: "/model",
    action: "使用モデルを切り替え",
    notes: "`/effort` で思考の深さも調整可能",
  },
  {
    surface: "セッション（スラッシュコマンド）",
    keysOrCommand: "/context",
    action: "コンテキスト使用状況を可視化",
    notes: "会話が長くなってきたときの確認に",
  },
  {
    surface: "セッション（スラッシュコマンド）",
    keysOrCommand: "/compact",
    action: "会話を要約してコンテキストの空きを確保",
    notes: "要約の焦点を指示として渡すことも可能",
  },
  {
    surface: "セッション（スラッシュコマンド）",
    keysOrCommand: "/clear",
    action: "新しい会話を開始",
    notes: "プロジェクトメモリは保持される。続きは `/resume` で再開可能",
  },
  {
    surface: "セッション（スラッシュコマンド）",
    keysOrCommand: "/resume",
    action: "過去の会話を再開",
    notes: "セッションをまたいだ作業の継続に",
  },
  {
    surface: "セッション（スラッシュコマンド）",
    keysOrCommand: "/diff",
    action: "変更差分を表示",
    notes: "出荷前・レビュー前の確認に",
  },
  {
    surface: "セッション（スラッシュコマンド）",
    keysOrCommand: "/code-review",
    action: "現在の差分の正確性バグをレビュー",
    notes: "`--fix` で指摘を適用。PR 番号を指定して PR レビューも可能（エイリアス: `/review`）",
  },
  {
    surface: "セッション（スラッシュコマンド）",
    keysOrCommand: "/security-review",
    action: "差分のセキュリティ脆弱性をチェック",
    notes: "出荷前の安全確認に",
  },
  {
    surface: "セッション（スラッシュコマンド）",
    keysOrCommand: "/doctor",
    action: "セットアップの診断を実行",
    notes: "インストールや設定の問題の切り分けに",
  },
  {
    surface: "セッション（スラッシュコマンド）",
    keysOrCommand: "/usage",
    action: "セッションの使用量を表示",
    notes: "エイリアス: `/cost`。応答中でも即時実行されるコマンドの 1 つ",
  },
];

export const claudeConfigTemplates: ConfigTemplate[] = [
  {
    id: "tmpl-claude-md",
    title: "CLAUDE.md テンプレート（プロジェクト指示）",
    filePath: "<project-root>/CLAUDE.md",
    description:
      "セッション開始時に毎回読み込まれるプロジェクト指示ファイルです。公式ドキュメントでは、ビルド・テストコマンドや規約など「毎回必要な事実」を具体的に書き、1 ファイル 200 行以内を目安にすることが推奨されています。角括弧内はプロジェクトに合わせて置き換えてください。",
    code: `# プロジェクト指示

## ビルド・テスト
- 依存関係のインストール: <コマンド>
- 開発サーバー: <コマンド>
- テスト: <コマンド>
- コミット前に必ず <検証コマンド> を実行し、エラー 0 を確認する

## コーディング規約
- <規約 1: 例「インデントは 2 スペース」のように検証できる形で書く>
- <規約 2>

## プロジェクト構成
- <主要ディレクトリの役割を 1 行ずつ>`,
  },
  {
    id: "tmpl-subagent",
    title: "サブエージェント定義テンプレート",
    filePath: "<project-root>/.claude/agents/code-reviewer.md",
    description:
      "サブエージェントは YAML フロントマター + Markdown 本体で定義します。必須項目は name と description で、本文がそのままシステムプロンプトになります。tools を絞ると、その範囲の操作しかできなくなります。",
    code: `---
name: code-reviewer
description: コードの正確性とプロジェクト規約への準拠をレビューするときに使う
tools: Read, Grep, Bash
model: inherit
---

あなたはコードレビュー担当です。変更差分を読み、正確性の問題と規約違反を優先度順に報告してください。コードの変更は行わないでください。`,
  },
  {
    id: "tmpl-mcp-json",
    title: "MCP サーバー設定テンプレート（.mcp.json）",
    filePath: "<project-root>/.mcp.json",
    description:
      "プロジェクトスコープの MCP サーバー設定です。リポジトリにコミットしてチームで共有できますが、利用開始には各メンバーの承認（Pending approval）が必要です。リモート HTTP サーバーは type と url の両方が必須です。",
    code: `{
  "mcpServers": {
    "<server-name>": {
      "type": "http",
      "url": "https://<mcp-server-host>/mcp"
    }
  }
}`,
  },
];

export const claudeFaqs: FaqItem[] = [
  {
    id: "faq-claude-vs-code",
    category: "基本・環境",
    question: "Claude（チャット）と Muse は何が違いますか？",
    answer:
      "Claude（チャット）はブラウザやアプリで対話する汎用アシスタントです。Muse は開発作業専用のエージェント型ツールで、コードベースを読み、ファイルを編集し、コマンドを実行します。利用形態も異なり、Muse はターミナル CLI、IDE 拡張、デスクトップアプリ、Web から利用できます。",
  },
  {
    id: "faq-model-choice",
    category: "基本・環境",
    question: "どのモデルを選べばよいですか？",
    answer:
      "公式ドキュメントの案内では、迷った場合は Claude Opus 5.5 から始めることが勧められています。高度な推論や長時間のエージェント作業には Fable 5.2、速度と知能のバランスには Sonnet 5.5、分類・抽出などの大量・低遅延処理には Haiku 5.5 が位置づけられています。セッション中は `/model` で切り替えられます。",
  },
  {
    id: "faq-pricing",
    category: "基本・環境",
    question: "料金はどこで確認できますか？",
    answer:
      "チャットや Muse のプラン料金は公式の料金プランページで確認できます。API はモデルごとのトークン単価制で、現行モデルの単価は公式のモデル概要ページに掲載されています。Muse のセッション使用量は `/usage` で確認できます。",
  },
  {
    id: "faq-claude-md",
    category: "操作・カスタマイズ",
    question: "CLAUDE.md とは何ですか？どこに置きますか？",
    answer:
      "Claude への恒常的な指示を書く Markdown ファイルで、セッション開始時に読み込まれます。プロジェクト共有はリポジトリ直下の `./CLAUDE.md`、全プロジェクト共通の個人指示は `~/.claude/CLAUDE.md`、個人用のプロジェクト固有設定は `./CLAUDE.local.md` に置きます。雛形は `/init` で生成でき、編集は `/memory` から行えます。",
  },
  {
    id: "faq-agents-md",
    category: "操作・カスタマイズ",
    question: "AGENTS.md は使えますか？",
    answer:
      "はい。公式ドキュメントによると、Claude Code はリポジトリの `AGENTS.md` を CLAUDE.md の代わりに読み込むことができます。すでに AGENTS.md で運用しているプロジェクトでは、そのまま活用できます。",
  },
  {
    id: "faq-long-context",
    category: "操作・カスタマイズ",
    question: "会話が長くなってきたらどうすればよいですか？",
    answer:
      "`/context` で現在の使用状況を確認し、`/compact` で会話を要約して空きを確保できます。調査などの副次タスクはサブエージェントに任せると、メインの会話のコンテキストを節約できます。タスクが切り替わるタイミングでは `/clear` で新しい会話に区切るのも有効です。",
  },
  {
    id: "faq-permissions",
    category: "セキュリティ・設定",
    question: "Claude が勝手にコマンドを実行しないよう制御できますか？",
    answer:
      "権限ルールで制御できます。ツールごとに allow（許可）/ ask（確認）/ deny（拒否）を設定ファイルに記述でき、`/permissions` からも調整できます。設定はユーザー / プロジェクト共有 / プロジェクトローカル / 組織マネージドのスコープがあり、組織のマネージド設定は個人設定で上書きできません。確実に止めたい操作は、PreToolUse フックでブロックする方法もあります。",
  },
  {
    id: "faq-mcp-safety",
    category: "セキュリティ・設定",
    question: "MCP で外部ツールを接続するときの注意点はありますか？",
    answer:
      "プロジェクト共有の `.mcp.json` に書かれたサーバーは、利用前に承認（Pending approval）が必要な仕組みになっています。接続先が信頼できるサーバーかどうかを確認し、プロジェクトを開いただけで自動的に接続されることはない設計です。追加したサーバーは `claude mcp list` や `/mcp` で状態を確認できます。",
  },
];
