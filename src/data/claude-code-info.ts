// Claude Code情報局のコンテンツデータ
// 出どころ: Anthropic 公式ドキュメント（いずれも 2026-11-29 に GET で最終遷移先 URL・
// HTTP 200・ページタイトルを実測確認済み）。
// - Claude Code の概要・サーフェス・導入: Claude Code Docs「Overview」
//   https://code.claude.com/docs/en/overview ／「Quickstart」https://code.claude.com/docs/en/quickstart
// - コマンド: 「Commands」https://code.claude.com/docs/en/commands ／
//   「CLI reference」https://code.claude.com/docs/en/cli-reference
// - CLAUDE.md / メモリ / ルール: 「How Claude remembers your project」https://code.claude.com/docs/en/memory
// - 設定ファイルと優先順位: 「Settings files and precedence」https://code.claude.com/docs/en/settings
// - 権限ルール: 「Configure permissions」https://code.claude.com/docs/en/permissions
// - 権限モード: 「Choose a permission mode」https://code.claude.com/docs/en/permission-modes
// - モデル設定とエイリアス: 「Model configuration」https://code.claude.com/docs/en/model-config
// - サブエージェント: 「Create custom subagents」https://code.claude.com/docs/en/sub-agents
// - Skills: 「Extend Claude with skills」https://code.claude.com/docs/en/skills
// - Hooks: 「Automate actions with hooks」https://code.claude.com/docs/en/hooks-guide
// - MCP: 「Connect Claude Code to tools via MCP」https://code.claude.com/docs/en/mcp
// - チェックポイント: 「Checkpointing」https://code.claude.com/docs/en/checkpointing
// - ヘッドレス実行: 「Run Claude Code programmatically」https://code.claude.com/docs/en/headless
// - Agent SDK: 「Agent SDK overview」https://code.claude.com/docs/en/agent-sdk/overview
// - IDE 連携: 「Use Claude Code in VS Code」https://code.claude.com/docs/en/vs-code ／
//   「JetBrains IDEs」https://code.claude.com/docs/en/jetbrains
// - デスクトップ / クラウド: 「Desktop application」https://code.claude.com/docs/en/desktop ／
//   「Use Claude Code in the cloud」https://code.claude.com/docs/en/claude-code-on-the-web
// - GitHub Actions: 「Claude Code GitHub Actions」https://code.claude.com/docs/en/github-actions
// - モデル名・API ID・コンテキストウィンドウ・最大出力・API 料金:
//   Claude Platform Docs「Models overview」https://platform.claude.com/docs/en/models/overview
// - プランと料金: 「Plans & pricing」https://claude.com/pricing
// ※ 対象は Anthropic のコーディングエージェント「Claude Code」に限定しています。
//    対話型の Claude（チャット）自体の製品ツアーは扱いません。
// ※ 架空の社内制度・数値・事例は記載せず、公式仕様に基づく機能解説と汎用的な実務実行例のみを掲載しています。

export type SurfaceId = "terminal" | "vscode" | "jetbrains" | "desktop" | "web";

export interface ClaudeCodeSurface {
  id: SurfaceId;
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
  | "導入・基本操作"
  | "カスタマイズ・拡張"
  | "連携・自動化"
  | "セキュリティ・権限";

export interface ClaudeCodeFeature {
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

export interface PlanItem {
  id: string;
  name: string;
  price: string;
  audience: string;
  highlights: string[];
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
  { label: "Claude Code ドキュメント（概要）", href: "https://code.claude.com/docs/en/overview" },
  { label: "クイックスタート", href: "https://code.claude.com/docs/en/quickstart" },
  { label: "ベストプラクティス", href: "https://code.claude.com/docs/en/best-practices" },
  { label: "コマンド一覧", href: "https://code.claude.com/docs/en/commands" },
  { label: "CLI リファレンス", href: "https://code.claude.com/docs/en/cli-reference" },
  { label: "CLAUDE.md とメモリ", href: "https://code.claude.com/docs/en/memory" },
  { label: "設定と優先順位", href: "https://code.claude.com/docs/en/settings" },
  { label: "モデル設定", href: "https://code.claude.com/docs/en/model-config" },
  { label: "モデル概要（Platform）", href: "https://platform.claude.com/docs/en/models/overview" },
  { label: "Agent SDK 概要", href: "https://code.claude.com/docs/en/agent-sdk/overview" },
  { label: "料金プラン", href: "https://claude.com/pricing" },
  { label: "ヘルプセンター", href: "https://support.claude.com/en/" },
];

export const claudeCodeSurfaces: ClaudeCodeSurface[] = [
  {
    id: "terminal",
    name: "ターミナル CLI",
    badge: "フル機能 CLI",
    tagline: "ターミナルから使う、最も基本の利用形態",
    description:
      "プロジェクトのディレクトリで `claude` を実行して使うフル機能の CLI です。ファイル編集、コマンド実行、プロジェクト全体の管理をコマンドラインから行います。他のすべてのサーフェスと同じ Claude Code エンジンに接続し、CLAUDE.md・設定・MCP サーバーを共通利用できます。",
    highlights: [
      "ネイティブインストーラ（推奨）のほか Homebrew / WinGet / apt・dnf・apk でも導入可能",
      "初回起動時にログイン。サブスクリプションまたは Console アカウントで認証",
      "`claude --version` で導入確認、`claude update` で最新版へ更新",
    ],
    recommendedFor: "日常の対話的開発全般、スクリプト連携の下地",
    docUrl: "https://code.claude.com/docs/en/overview",
  },
  {
    id: "vscode",
    name: "VS Code 拡張",
    badge: "IDE 拡張",
    tagline: "VS Code に統合されたグラフィカルなインターフェース",
    description:
      "VS Code 向けの公式拡張で、IDE 内にネイティブなグラフィカルインターフェースを提供します。公式ドキュメントでは VS Code で使う推奨方法とされています。Cursor などの VS Code フォークにも導入でき、拡張が使えないエディタでは統合ターミナルで CLI を使います。",
    highlights: [
      "前提は VS Code 1.94.0 以降。有料サブスクリプションまたは Console アカウントでサインイン（API キー不要）",
      "Claude の計画（プラン）を承認前にレビュー・編集できる",
      "選択範囲の @ メンション、会話履歴、複数会話のタブ・ウィンドウ運用に対応",
    ],
    recommendedFor: "計画や差分を目で確認しながら進めるコーディング",
    docUrl: "https://code.claude.com/docs/en/vs-code",
  },
  {
    id: "jetbrains",
    name: "JetBrains プラグイン",
    badge: "IDE プラグイン",
    tagline: "JetBrains 系 IDE 向けの公式プラグイン",
    description:
      "IntelliJ IDEA、PyCharm、Android Studio、WebStorm、PhpStorm、GoLand など JetBrains 系 IDE 向けのプラグインです。プラグインは IDE の統合ターミナルで `claude` コマンドを実行して接続するため、CLI 本体のインストールもあわせて必要です。",
    highlights: [
      "変更差分をターミナルではなく IDE の差分ビューアで表示",
      "エディタの現在の選択範囲やタブが自動でコンテキストとして共有される",
      "IDE の検査診断（Lint や構文エラー）を Claude が読み取り可能",
      "外部ターミナルからは `/ide` コマンドで接続",
    ],
    recommendedFor: "JetBrains 系 IDE を主環境にしている開発",
    docUrl: "https://code.claude.com/docs/en/jetbrains",
  },
  {
    id: "desktop",
    name: "デスクトップアプリ（Code タブ）",
    badge: "デスクトップ",
    tagline: "Claude デスクトップアプリの Code タブで使う",
    description:
      "Claude デスクトップアプリでは、Claude Code は「Code」タブとして提供されます。各会話は独立したセッションで、サイドバーから複数セッションを並行して走らせることができます。実行場所はローカルマシン、クラウド、SSH から選べます。",
    highlights: [
      "差分のレビューとコメント、PR の CI 状況の追跡が可能",
      "チャット・差分・ブラウザ・ターミナル・ファイルエディタのペインを並べて配置可能",
      "GitHub、Slack、Linear などの外部ツールとも接続可能",
    ],
    recommendedFor: "複数セッションの並行運用と GUI 中心の作業",
    docUrl: "https://code.claude.com/docs/en/desktop",
  },
  {
    id: "web",
    name: "Web / クラウドセッション",
    badge: "クラウド",
    tagline: "ブラウザやモバイルから使うクラウド実行",
    description:
      "クラウドセッションは Anthropic が管理するクラウド基盤（または組織のセルフホスト環境）で動く Claude Code セッションです。ノート PC を閉じてもセッションは継続し、どのデバイスからでも確認や指示ができます。利用量はプランの上限に合算され、クラウド VM 自体への別料金はありません。",
    highlights: [
      "入口はブラウザの claude.ai/code、モバイルアプリの Code タブ、デスクトップアプリ、ターミナルの `claude --cloud`",
      "GitHub と接続するとリポジトリのクローンとブランチのプッシュが可能",
      "クラウドで始めたセッションは `/teleport` でターミナルへ引き継ぎ可能",
    ],
    recommendedFor: "長時間タスクの放置実行、外出先からの進捗確認と指示",
    docUrl: "https://code.claude.com/docs/en/claude-code-on-the-web",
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

// 出どころ: 「Plans & pricing」https://claude.com/pricing（2026-11-29 実測）
// Claude Code はすべての有料プランに含まれ、プランの使用量と合算されます。Free プランには含まれません。
export const claudePlans: PlanItem[] = [
  {
    id: "pro",
    name: "Pro",
    price: "$20 / 月（年払いでは $17 / 月）",
    audience: "個人の日常利用",
    highlights: [
      "Claude Code を含む有料プランの入口",
      "使用量は Free の少なくとも5倍（5時間枠あたり、公式 FAQ 記載）",
      "Fable は usage credits（従量クレジット）で利用",
    ],
    docUrl: "https://claude.com/pricing",
  },
  {
    id: "max",
    name: "Max",
    price: "$100 / 月",
    audience: "一日中使う個人",
    highlights: [
      "使用量は Pro の5倍（5時間枠・週次の両方）",
      "Fable を週次上限の半分まで利用可能",
      "月 $100 分の API クレジット付き",
    ],
    docUrl: "https://claude.com/pricing",
  },
  {
    id: "ultra",
    name: "Ultra",
    price: "$200 / 月",
    audience: "最も長いタスクを回す個人",
    highlights: [
      "週次使用量は Pro の10倍",
      "認証済みアカウントでは5時間枠の上限なし",
      "月 $200 分の API クレジット付き",
    ],
    docUrl: "https://claude.com/pricing",
  },
  {
    id: "team",
    name: "Team",
    price: "シート制（価格は公式料金ページで確認）",
    audience: "チーム・組織",
    highlights: [
      "Standard シートは Pro 以上の使用量、Premium シートは Standard の5倍（公式 FAQ 記載）",
      "Claude Code を含む有料プラン",
      "組織での共有と管理を前提としたプラン",
    ],
    docUrl: "https://claude.com/pricing",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "$20 / 席 / 月 + API 従量課金（年払い）",
    audience: "大規模組織",
    highlights: [
      "Team の内容に加え、SCIM、監査ログ、カスタムデータ保持、ロールベースアクセス（公式 FAQ 記載）",
      "料金は利用するモデルとタスク量に応じて変動",
      "Claude Code を含む有料プラン",
    ],
    docUrl: "https://claude.com/pricing",
  },
  {
    id: "console",
    name: "Claude Console（API）",
    price: "従量課金（モデル別トークン単価）",
    audience: "API クレジットで使う場合",
    highlights: [
      "Console アカウントの API クレジットで Claude Code を利用可能（クイックスタート記載）",
      "モデル単価は公式のモデル概要ページに掲載",
      "重いコーディングでは、サブスクリプションから従量課金へ切り替える選択肢として公式 FAQ が案内",
    ],
    docUrl: "https://claude.com/pricing",
  },
];

export const claudeCodeFeatures: ClaudeCodeFeature[] = [
  {
    id: "install-quickstart",
    category: "導入・基本操作",
    name: "インストールと初回セッション",
    summary:
      "導入はターミナルでインストールコマンドを実行し、プロジェクトのディレクトリで `claude` を起動するだけです。初回起動時にブラウザでログインします。",
    details: [
      "インストール方法はネイティブインストーラ（推奨）、Homebrew、WinGet、apt / dnf / apk など複数から選択可能",
      "導入確認は `claude --version`（バージョン番号と (Claude Code) が表示される）",
      "ログインに使えるのは Claude の有料サブスクリプション（Pro / Max / Ultra / Team / Enterprise）、Claude Console、対応クラウドプロバイダ",
      "ネイティブ Windows では Bash ツール用に Git for Windows の導入が推奨（無い場合は PowerShell をシェルとして使用）",
    ],
    practicalTip:
      "まずクイックスタートの手順で「コードベースについて質問する → 小さな修正をする → Git 操作」の一巡を体験すると、以降の機能解説が具体的に理解できます。",
    docUrl: "https://code.claude.com/docs/en/quickstart",
  },
  {
    id: "model-selection",
    category: "導入・基本操作",
    name: "モデル選択とエイリアス",
    shortcutOrSyntax: "/model",
    summary:
      "Claude Code ではモデル名のほか、バージョン番号を覚えなくてよいエイリアス（`opus` / `sonnet` / `haiku` / `fable` / `opusplan`）でモデルを指定できます。",
    details: [
      "Anthropic API では `opus` は Opus 5.5、`sonnet` は Sonnet 5.5、`haiku` は Haiku 5.5 に解決（プロバイダによって解決先が異なる場合あり）",
      "`opusplan` はプランモード中は Opus、実行時は Sonnet に切り替える特殊モード",
      "指定方法は優先順に `/model`（セッション中）→ 起動時 `--model` → 環境変数 `ANTHROPIC_MODEL` → 設定ファイルの `model`",
      "Fable 系はどのプランでも既定にはならず、`/model fable` などで明示的に選択する",
    ],
    practicalTip:
      "日常のコーディングは `sonnet`、複雑な推論は `opus`、分類・抽出のような大量処理は `haiku` と使い分けるとコストと速度のバランスが取れます。",
    docUrl: "https://code.claude.com/docs/en/model-config",
  },
  {
    id: "slash-commands",
    category: "導入・基本操作",
    name: "スラッシュコマンド",
    shortcutOrSyntax: "入力欄で `/` を入力して一覧表示",
    summary:
      "セッション内からモデル切替・権限管理・コンテキスト整理・レビューなどを実行するコマンド群です。コマンド名に続けたテキストは引数として渡されます。",
    details: [
      "`/plan` で大きな変更の前にプランモードへ切り替え",
      "`/model` と `/effort` でモデルと思考の深さを調整",
      "`/context` で使用状況を確認し、`/compact` で要約して空きを確保",
      "プロンプト先頭では Skill を最大6つまで連結して呼び出すことも可能",
      "`/status`、`/tasks`、`/usage` など一部のコマンドは応答中でも即時実行される",
    ],
    practicalTip:
      "作業の節目（着手前・出荷前・セッション切替時）で使うコマンドを覚えると、セッション運用が安定します。早見表はリファレンスタブにまとめています。",
    docUrl: "https://code.claude.com/docs/en/commands",
  },
  {
    id: "session-checkpoint",
    category: "導入・基本操作",
    name: "セッション管理とチェックポイント（巻き戻し）",
    shortcutOrSyntax: "/rewind",
    summary:
      "Claude Code はプロンプトごとにチェックポイントを自動で記録し、ファイル編集と会話を過去の状態へ巻き戻せます。タスクごとにセッションを分ける運用と組み合わせます。",
    details: [
      "`/rewind`（エイリアス `/undo`）または入力欄が空の状態で Esc を2回押して巻き戻しメニューを開く",
      "巻き戻しでは「コードと会話の両方」「会話のみ」「コードのみ」の復元に加え、会話の一部要約も選択可能",
      "`/clear` でプロジェクトメモリを保持したまま新しい会話を開始、`/resume` で過去の会話を再開、`/branch` で会話を分岐",
      "Bash コマンドだけが変更したファイルは追跡対象外で、チェックポイントはバージョン管理の代わりにはならない（公式ドキュメント明記）",
    ],
    practicalTip:
      "タスクが変わったら `/clear` で区切ると、前の文脈に引きずられない安定した応答になります。大きな試行の前後はチェックポイントで安全に戻れます。",
    docUrl: "https://code.claude.com/docs/en/checkpointing",
  },
  {
    id: "ide-integration",
    category: "導入・基本操作",
    name: "IDE 連携（VS Code / JetBrains）",
    summary:
      "公式の IDE 連携を使うと、差分表示や選択範囲の共有がエディタ内で完結します。VS Code は拡張、JetBrains はプラグインが提供されます。",
    details: [
      "VS Code 拡張は公式ドキュメントで推奨方法とされ、計画のレビュー・編集、編集の自動承認、会話履歴に対応",
      "JetBrains プラグインは統合ターミナルで CLI を実行する方式で、CLI 本体のインストールが別途必要",
      "JetBrains では差分が IDE の差分ビューアに開き、選択範囲と検査診断が Claude と共有される",
      "拡張やプラグインが使えない環境では、統合ターミナルで `claude` を実行すれば CLI として利用可能",
    ],
    practicalTip:
      "IDE 連携時も CLAUDE.md・設定・MCP は CLI と共通です。まず CLI で運用を固め、差分確認の効率化に IDE 連携を足す進め方が手戻りが少なくなります。",
    docUrl: "https://code.claude.com/docs/en/vs-code",
  },
  {
    id: "claude-md-memory",
    category: "カスタマイズ・拡張",
    name: "CLAUDE.md とメモリ",
    summary:
      "プロジェクトや個人の指示を Markdown ファイルに書いて、セッションをまたいで Claude に保持させる仕組みです。セッション開始時に自動で読み込まれます。",
    details: [
      "配置場所: プロジェクトの `./CLAUDE.md`（または `./.claude/CLAUDE.md`）、個人用の `~/.claude/CLAUDE.md`、個人×プロジェクト用の `./CLAUDE.local.md`、組織の管理ポリシー用ファイル",
      "`/init` で雛形を生成し、`/memory` で編集",
      "リポジトリの `AGENTS.md` を CLAUDE.md の代わりに読み込むことも可能",
      "`.claude/rules/` にパス範囲付きルール（`paths` フロントマター）を置くと、対象ファイル作業時のみ読み込み",
      "Claude 自身が学習を書き留める Auto memory も利用可能（`MEMORY.md` の先頭200行または25KBまでを読み込み）",
    ],
    practicalTip:
      "公式ドキュメントでは 1 ファイル 200 行以内を目安に、検証できる具体的な指示（例: コミット前にテストを実行）を書くことが推奨されています。",
    docUrl: "https://code.claude.com/docs/en/memory",
  },
  {
    id: "skills",
    category: "カスタマイズ・拡張",
    name: "Skills（スキル）",
    shortcutOrSyntax: "/<skill-name>",
    summary:
      "定型手順や専門知識を `SKILL.md` にパッケージ化し、必要なときにだけ Claude が読み込んで使う拡張の仕組みです。本文は使用時にだけ読み込まれるため、長い手順でも常時コンテキストを消費しません。",
    details: [
      "配置場所: 個人用は `~/.claude/skills/<skill-name>/SKILL.md`、プロジェクト共有は `.claude/skills/<skill-name>/SKILL.md`",
      "YAML フロントマターで名前や説明を定義し、Claude が関連タスクで自動利用するほか、`/skill-name` で直接呼び出しも可能",
      "Agent Skills オープン標準に準拠し、Claude Code 独自の拡張（呼び出し制御など）も利用可能",
      "従来形式の `.claude/commands/` の Markdown ファイルも引き続き動作する",
    ],
    practicalTip:
      "CLAUDE.md に常時書くほどではない多手順の作業や、毎回貼り付けている指示・チェックリストは、Skill に切り出すとコンテキストを節約できます。",
    docUrl: "https://code.claude.com/docs/en/skills",
  },
  {
    id: "subagents",
    category: "カスタマイズ・拡張",
    name: "サブエージェント",
    summary:
      "特定タスク専用の AI アシスタントを分離したコンテキストで動かす仕組みです。調査やログ解析のような副次タスクを任せることで、メインの会話のコンテキストを節約できます。",
    details: [
      "専用のシステムプロンプト・ツール制限・権限を個別に設定可能",
      "組み込みの Explore（調査）/ Plan（計画）/ general-purpose が既定で利用可能",
      "カスタム定義は `.claude/agents/`（プロジェクト）や `~/.claude/agents/`（個人）に Markdown + YAML フロントマターで配置し、必須項目は `name` と `description`",
      "起動時に `--agents` フラグで JSON 定義を渡すことも可能",
      "コスト重視のタスクは Haiku など低コストモデルへ割り当て可能",
    ],
    practicalTip:
      "サブエージェントの description は委任判断に使われるため、短く具体的に書くことが公式ドキュメントでも推奨されています。",
    docUrl: "https://code.claude.com/docs/en/sub-agents",
  },
  {
    id: "hooks",
    category: "カスタマイズ・拡張",
    name: "Hooks（フック）",
    shortcutOrSyntax: "/hooks",
    summary:
      "Claude Code のライフサイクルの特定タイミングで、定義したシェルコマンドを自動実行する仕組みです。LLM の判断に頼らず、決まった処理を確定的に実行できます。プロンプト型・エージェント型のフックもあります。",
    details: [
      "設定は settings ファイルの `hooks` に記述し、プロジェクト共有も可能",
      "イベントの例: SessionStart（開始時）、PreToolUse（ツール実行前・ブロック可能）、PostToolUse（実行後）、Notification（入力待ち通知）、Stop（応答終了時）など",
      "活用例: 編集後の自動フォーマット、保護ファイルへの編集ブロック、コンパクション後のコンテキスト再注入",
      "CLAUDE.md は「文脈」であって強制力はなく、Claude の判断によらず止めたい操作は PreToolUse フックで担保する（公式メモリドキュメント記載）",
    ],
    practicalTip:
      "「必ず守らせたい」制約は CLAUDE.md の文章ではなく、Hooks のような強制力のある仕組みで担保するのが確実です。",
    docUrl: "https://code.claude.com/docs/en/hooks-guide",
  },
  {
    id: "settings",
    category: "カスタマイズ・拡張",
    name: "設定ファイルと優先順位",
    summary:
      "Claude Code の挙動は JSON の設定ファイルで管理します。適用範囲の異なる複数のファイルがあり、同じキーは上位の値が優先されます。",
    details: [
      "ユーザー設定 `~/.claude/settings.json`（全プロジェクト共通の個人設定）",
      "プロジェクト共有 `.claude/settings.json`（バージョン管理してチームで共有）",
      "プロジェクトローカル `.claude/settings.local.json`（個人用。Git 対象外）",
      "優先順位は「組織のマネージド設定 → コマンドライン（`--settings`）→ プロジェクトローカル → プロジェクト共有 → ユーザー設定」",
      "`/config` で対話的に変更、`/status` の Setting sources で適用中の設定ソースを確認",
    ],
    practicalTip:
      "チーム共通の権限やフックは `.claude/settings.json` にコミットし、個人の例外は `.claude/settings.local.json` に分けるのが公式ドキュメントの案内です。",
    docUrl: "https://code.claude.com/docs/en/settings",
  },
  {
    id: "mcp-integration",
    category: "連携・自動化",
    name: "MCP 連携",
    shortcutOrSyntax: "claude mcp add",
    summary:
      "Model Context Protocol（オープン標準）の MCP サーバーを接続し、外部ツール・データベース・API へ Claude Code から直接アクセスする仕組みです。",
    details: [
      "課題管理、監視ダッシュボード、データベースなどをチャットへの貼り付けなしで参照・操作",
      "接続方式はリモート HTTP（推奨）/ SSE / WebSocket / ローカル stdio",
      "スコープはローカル（既定）/ プロジェクト / ユーザー。プロジェクト共有は `.mcp.json` に記述し、利用には承認とワークスペースの信頼が必要",
      "`claude mcp list` で接続状態（Connected / Needs authentication / Failed to connect / Pending approval）を確認",
    ],
    practicalTip:
      "データをチャットに貼り付けて作業することが増えたら、そのツール用の MCP サーバー接続を検討するのが公式ドキュメントの案内です。",
    docUrl: "https://code.claude.com/docs/en/mcp",
  },
  {
    id: "headless-sdk",
    category: "連携・自動化",
    name: "ヘッドレス実行と Agent SDK",
    shortcutOrSyntax: "claude -p \"query\"",
    summary:
      "`-p`（`--print`）フラグで非対話モードで実行し、スクリプトや CI/CD に組み込む使い方です。同じ仕組みは Agent SDK として Python / TypeScript のライブラリからも利用できます。",
    details: [
      "`claude -p` はプロンプトを実行して終了し、成否は終了コード（0 / 非0）で判定可能",
      "`--output-format` で text / json / stream-json の出力形式を切替可能で、stdin からのパイプ入力にも対応",
      "`--allowedTools` でツールの事前承認、`--continue` / `--resume` で会話の継続が可能",
      "Agent SDK は Claude Code と同じツール・エージェントループ・コンテキスト管理をライブラリとして提供",
    ],
    practicalTip:
      "CI では `--bare` を付けるとフックや CLAUDE.md 等の自動読み込みを省いて高速に起動できます。ただし認証は `ANTHROPIC_API_KEY` 等の用意が必要です。",
    docUrl: "https://code.claude.com/docs/en/headless",
  },
  {
    id: "ci-github-actions",
    category: "連携・自動化",
    name: "GitHub Actions / CI 連携",
    summary:
      "GitHub Actions のワークフロー内で Claude Code を実行する公式アクション（`anthropics/claude-code-action`）です。Issue や PR へのメンションに応答させたり、イベント駆動で自動実行させたりできます。",
    details: [
      "PR や Issue のコメントで `@claude` とメンションすると、分析・実装・コミットのプッシュまで対応",
      "`prompt` 入力を与えるとメンションを待たずに自動実行するオートメーションモードになる",
      "導入はセッション内の `/install-github-app` によるクイックセットアップ、または手動セットアップ",
      "GitLab CI/CD 向けの連携も公式ドキュメントで案内されている",
    ],
    practicalTip:
      "プロジェクト標準は CLAUDE.md に定義しておくと、Actions 上の Claude も同じ基準で PR 作成やレビューを行います。",
    docUrl: "https://code.claude.com/docs/en/github-actions",
  },
  {
    id: "remote-cloud",
    category: "連携・自動化",
    name: "クラウドセッションと Remote Control",
    summary:
      "作業の実行場所をローカルとクラウドの間で行き来させる仕組みです。クラウドセッションは PC を閉じても継続し、Remote Control ではローカルセッションを別デバイスから継続できます。",
    details: [
      "ターミナルから `claude --cloud` でクラウドセッションを開始（現在のリポジトリをクラウド側でクローン）",
      "クラウドセッションは `/teleport`（CLI では `claude --teleport`）でターミナルへ引き継ぎ可能",
      "`/remote-control` でローカルセッションを電話や別デバイスから継続可能",
      "バックグラウンドセッションは `/background` で切り離し、`claude agents` で監視する",
    ],
    practicalTip:
      "複雑なタスクはローカルでプランモードで計画を固めてからクラウドへ送ると、放置実行でも手戻りが少なくなります。",
    docUrl: "https://code.claude.com/docs/en/claude-code-on-the-web",
  },
  {
    id: "permissions",
    category: "セキュリティ・権限",
    name: "権限ルール（Permissions）",
    shortcutOrSyntax: "/permissions",
    summary:
      "Claude Code が確認なしで実行できる操作を、allow / ask / deny ルールで細かく制御する仕組みです。ルールは deny → ask → allow の順に評価され、最初に一致したものが結果を決めます。",
    details: [
      "ルールは `Tool` または `Tool(specifier)` の形式で記述（例: `Bash(npm run *)`、`Read(./.env)`、`WebFetch(domain:example.com)`）",
      "`/permissions` ダイアログでルール一覧と出どころの設定ファイルを確認・変更可能",
      "「Yes, and don't ask again」を選ぶと Bash コマンド等の恒久ルールが `.claude/settings.local.json` に保存される",
      "deny ルールは権限モードによらず常に有効で、allow ルールで deny を部分的に解除することはできない",
    ],
    practicalTip:
      "日常的に使う安全なコマンドだけ allow に登録し、破壊的操作は deny または ask のままにすると、速度と安全のバランスが取れます。",
    docUrl: "https://code.claude.com/docs/en/permissions",
  },
  {
    id: "permission-modes",
    category: "セキュリティ・権限",
    name: "権限モード",
    shortcutOrSyntax: "Shift+Tab で切替",
    summary:
      "セッション全体の承認の厳しさを切り替えるモードです。CLI では Shift+Tab で循環切替でき、起動時は `--permission-mode` や設定の `permissions.defaultMode` で指定できます。",
    details: [
      "`default`（Manual）: 編集・コマンド実行・ネットワーク前に都度確認する",
      "`acceptEdits`: ファイル編集と一般的なファイルシステムコマンドを自動承認する",
      "`plan`: 読み取りと調査のみで、ソースファイルは編集しない",
      "`auto`: 確認の代わりに分類器モデルが操作を審査する。現行バージョンでは対話セッションの組み込み開始モード",
      "`dontAsk`: 確認が必要な操作を自動で拒否する（CI やスクリプト向け）。`bypassPermissions` は確認をすべて省略する（隔離されたコンテナ / VM 専用）",
    ],
    practicalTip:
      "未知のコードベースや慎重な作業では Manual、レビューしながら回す反復作業では acceptEdits、変更前の探索では plan と、作業の性質で使い分けるのが公式ドキュメントの整理です。",
    docUrl: "https://code.claude.com/docs/en/permission-modes",
  },
];

export const usageComparison: UsageComparisonRow[] = [
  {
    surface: "ターミナル CLI",
    entryPoint: "ターミナルで `claude` 実行",
    scope: "ローカルリポジトリ全体・コマンド実行",
    bestUseCase: "日常の対話的開発全般（機能実装、バグ修正、テスト実行、調査）",
  },
  {
    surface: "VS Code 拡張",
    entryPoint: "エディタ内の Claude Code パネル",
    scope: "編集中のプロジェクト",
    bestUseCase: "計画や差分をレビューしながら進めるコーディング",
  },
  {
    surface: "JetBrains プラグイン",
    entryPoint: "IDE 統合ターミナル + プラグイン",
    scope: "編集中のプロジェクト",
    bestUseCase: "JetBrains 系 IDE での差分表示・診断共有を伴う開発",
  },
  {
    surface: "デスクトップアプリ",
    entryPoint: "Claude アプリの Code タブ",
    scope: "ローカル / クラウド / SSH の各環境",
    bestUseCase: "複数セッションの並行運用",
  },
  {
    surface: "Web（クラウドセッション）",
    entryPoint: "claude.ai/code / モバイルの Code タブ",
    scope: "クラウド環境上のリポジトリ",
    bestUseCase: "PC を閉じても続く長時間タスク、別デバイスからの確認・指示",
  },
  {
    surface: "ヘッドレス / Agent SDK",
    entryPoint: "`claude -p` / Python・TypeScript ライブラリ",
    scope: "スクリプト・CI・自社アプリへの組み込み",
    bestUseCase: "自動化、CI 連携、独自エージェントの構築",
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
// 「CLI reference」https://code.claude.com/docs/en/cli-reference、「MCP」https://code.claude.com/docs/en/mcp
export const claudeCommands: CommandItem[] = [
  {
    surface: "CLI（シェル）",
    keysOrCommand: "claude",
    action: "対話セッションを開始",
    notes: "プロジェクトのディレクトリで実行。初回はログインを求められる",
  },
  {
    surface: "CLI（シェル）",
    keysOrCommand: "claude \"task\"",
    action: "初期プロンプト付きで対話セッションを開始",
    notes: "例: `claude \"fix the build error\"`（公式 CLI リファレンス記載）",
  },
  {
    surface: "CLI（シェル）",
    keysOrCommand: "claude -p \"query\"",
    action: "非対話モードでクエリを実行して終了",
    notes: "`--print` の短縮形。スクリプトや CI 向け。stdin のパイプ入力にも対応",
  },
  {
    surface: "CLI（シェル）",
    keysOrCommand: "claude -c",
    action: "現在のディレクトリの直近の会話を継続",
    notes: "`--continue` の短縮形",
  },
  {
    surface: "CLI（シェル）",
    keysOrCommand: "claude -r",
    action: "過去のセッションを ID または名前で再開",
    notes: "`--resume` の短縮形",
  },
  {
    surface: "CLI（シェル）",
    keysOrCommand: "claude --version",
    action: "インストール済みバージョンを表示",
    notes: "導入直後の疎通確認に使う（公式 Quickstart 記載）",
  },
  {
    surface: "CLI（シェル）",
    keysOrCommand: "claude update",
    action: "最新バージョンへ更新",
    notes: "特定バージョンの導入は `claude install [version]`",
  },
  {
    surface: "CLI（シェル）",
    keysOrCommand: "claude doctor",
    action: "インストールと設定の読み取り専用診断を表示",
    notes: "セッションを始めずにターミナルから実行できる診断",
  },
  {
    surface: "CLI（シェル）",
    keysOrCommand: "claude agents",
    action: "バックグラウンドセッションの監視・投入画面を開く",
    notes: "`/background` で切り離したセッションの確認に使う。`--json` でスクリプト向け出力も可能",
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
    notes: "Connected / Needs authentication / Failed to connect / Pending approval などの状態が表示される",
  },
  {
    surface: "セッション（スラッシュコマンド）",
    keysOrCommand: "/help",
    action: "利用可能なコマンドを表示",
    notes: "セッション中の基本操作の確認に",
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
    keysOrCommand: "/rewind",
    action: "コードと会話をチェックポイントまで巻き戻し",
    notes: "エイリアス: `/undo`。入力欄が空の状態で Esc を2回押しても開ける",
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
    keysOrCommand: "/tasks",
    action: "現在のセッションのバックグラウンド作業を一覧表示",
    notes: "完了したサブエージェントも含む。応答中でも即時実行される",
  },
  {
    surface: "セッション（スラッシュコマンド）",
    keysOrCommand: "/doctor",
    action: "セットアップの診断を実行",
    notes: "インストールや設定の問題の切り分けに。問題があれば修正も提案される",
  },
  {
    surface: "セッション（スラッシュコマンド）",
    keysOrCommand: "/status",
    action: "バージョン・アカウント・モデル・適用中の設定ソースを表示",
    notes: "応答中でも即時実行されるコマンドの 1 つ",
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
      "プロジェクトスコープの MCP サーバー設定です。リポジトリにコミットしてチームで共有できますが、利用開始には各メンバーの承認（Pending approval）とワークスペースの信頼が必要です。リモート HTTP サーバーは type と url の両方が必須です。",
    code: `{
  "mcpServers": {
    "<server-name>": {
      "type": "http",
      "url": "https://<mcp-server-host>/mcp"
    }
  }
}`,
  },
  {
    id: "tmpl-settings-json",
    title: "設定ファイルテンプレート（settings.json）",
    filePath: "~/.claude/settings.json",
    description:
      "権限ルールの基本形です。よく使う検証コマンドを確認なしで実行できるようにし、秘密情報を含むファイルの読み取りを拒否します。チーム共有にしたい場合はプロジェクトの `.claude/settings.json` に、個人の例外は `.claude/settings.local.json` に置きます。",
    code: `{
  "permissions": {
    "allow": [
      "Bash(npm run test)",
      "Bash(npm run lint)"
    ],
    "deny": [
      "Read(./.env)"
    ]
  }
}`,
  },
];

export const claudeFaqs: FaqItem[] = [
  {
    id: "faq-chat-vs-code",
    category: "基本・環境",
    question: "Claude（チャット）と Muse は何が違いますか？",
    answer:
      "Claude（チャット）はブラウザやアプリで対話する汎用アシスタントです。Muse は開発作業専用のエージェント型ツールで、コードベースを読み、ファイルを編集し、コマンドを実行します。本ページは Muse のみを対象にしています。なお、名前が似た Muse（Meta のパーソナルAIエージェント）と Codex（OpenAI のコーディングエージェント）は別製品で、それぞれ専用の情報局で解説しています。",
  },
  {
    id: "faq-plans",
    category: "基本・環境",
    question: "Muse はどのプランで使えますか？",
    answer:
      "公式 FAQ によると、Claude Code はすべての有料プラン（Pro / Max / Ultra / Team / Enterprise）に含まれ、プランの使用量と合算されます。Free プランには含まれません。ほかに、Claude Console アカウントの API クレジットによる従量課金や、対応するクラウドプロバイダ経由でも利用できます。",
  },
  {
    id: "faq-install",
    category: "基本・環境",
    question: "インストール方法を教えてください。",
    answer:
      "ターミナルで公式のインストールコマンドを実行します。方法はネイティブインストーラ（推奨）のほか、Homebrew、WinGet、apt / dnf / apk などが用意されています。導入後は新しいターミナルで `claude --version` を実行してバージョンが表示されれば完了です。初回起動時にブラウザでログインします。",
  },
  {
    id: "faq-model-choice",
    category: "基本・環境",
    question: "どのモデルを選べばよいですか？",
    answer:
      "公式ドキュメントの案内では、迷った場合は Claude Opus 5.5 から始めることが勧められています。高度な推論や長時間のエージェント作業には Fable 5.2、速度と知能のバランスには Sonnet 5.5、分類・抽出などの大量・低遅延処理には Haiku 5.5 が位置づけられています。セッション中は `/model` で切り替えられ、`opus` や `sonnet` などのエイリアスでも指定できます。",
  },
  {
    id: "faq-claude-md",
    category: "操作・カスタマイズ",
    question: "CLAUDE.md とは何ですか？どこに置きますか？",
    answer:
      "Claude への恒常的な指示を書く Markdown ファイルで、セッション開始時に読み込まれます。プロジェクト共有はリポジトリ直下の `./CLAUDE.md`（または `./.claude/CLAUDE.md`）、全プロジェクト共通の個人指示は `~/.claude/CLAUDE.md`、個人用のプロジェクト固有設定は `./CLAUDE.local.md` に置きます。雛形は `/init` で生成でき、編集は `/memory` から行えます。",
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
      "権限ルールと権限モードで制御できます。ツールごとに allow（許可）/ ask（確認）/ deny（拒否）を設定ファイルに記述でき、`/permissions` からも調整できます。セッション全体の厳しさは権限モード（Manual / acceptEdits / plan / auto / dontAsk / bypassPermissions）で切り替えます。設定はユーザー / プロジェクト共有 / プロジェクトローカル / 組織マネージドのスコープがあり、組織のマネージド設定は個人設定で上書きできません。確実に止めたい操作は、PreToolUse フックでブロックする方法もあります。",
  },
  {
    id: "faq-mcp-safety",
    category: "セキュリティ・設定",
    question: "MCP で外部ツールを接続するときの注意点はありますか？",
    answer:
      "プロジェクト共有の `.mcp.json` に書かれたサーバーは、利用前に承認（Pending approval）が必要で、ワークスペースを信頼するまでは承認が効かない仕組みになっています。接続先が信頼できるサーバーかどうかを確認し、プロジェクトを開いただけで自動的に接続されることはない設計です。追加したサーバーは `claude mcp list` や `/mcp` で状態を確認できます。",
  },
  {
    id: "faq-undo",
    category: "操作・カスタマイズ",
    question: "Claude の編集を取り消せますか？",
    answer:
      "はい。Claude Code はプロンプトごとにチェックポイントを自動で記録しており、`/rewind`（エイリアス `/undo`）でコードと会話を過去の状態へ巻き戻せます。ただし Bash コマンドだけが変更したファイルは追跡対象外のため、恒久的な履歴管理は Git などのバージョン管理と併用してください。",
  },
];
