// Codex情報局のコンテンツデータ
// 出どころ: OpenAI 公式ドキュメント（ChatGPT Learn / 旧 OpenAI Developers ドキュメント）。
// 掲載する全 URL は 2026-11-29 に GET で最終遷移先 URL・HTTP 200・ページタイトルを実測確認済み。
// 旧 URL（OpenAI Developers の Codex ドキュメント配下）は learn.chatgpt.com へリダイレクトされるため、
// リンクには最終遷移先の正規 URL のみを使用しています。
// - Codex の各サーフェス: Codex CLI / Codex IDE extension / Codex Cloud / ChatGPT desktop app（各公式ページ）
// - モデル名・モデル ID・位置づけ・コンテキスト: 公式「Models」ページ
// - 料金プラン: 公式「Pricing」ページ（ChatGPT Work と Codex は料金・クレジット・利用上限を共有）
// - AGENTS.md: 公式「Custom instructions with AGENTS.md」ページ
// - 設定: 公式「Config basics」「Configuration Reference」「Sample Configuration」ページ
// - Skills: 公式「Build skills」ページ / プラグイン: 公式「Skills & Plugins」ページ
// - MCP: 公式「Model Context Protocol」ページ
// - コマンド: 公式「Developer commands」ページおよび Codex CLI 公式ページ
// - サンドボックス・承認: 公式「Agent approvals & security」ページ
// - 認証: 公式「Authentication」ページ
// ※ 架空の社内制度・数値・事例は記載せず、公式仕様に基づく機能解説と汎用的な実務実行例のみを掲載しています。

export const CODEX_CLI_URL = "https://learn.chatgpt.com/docs/codex/cli";
export const CODEX_IDE_URL = "https://learn.chatgpt.com/docs/codex/ide";
export const CODEX_CLOUD_URL = "https://learn.chatgpt.com/docs/cloud";
export const CODEX_APP_URL = "https://learn.chatgpt.com/docs/app";
export const CODEX_AGENTS_MD_URL = "https://learn.chatgpt.com/docs/agent-configuration/agents-md";
export const CODEX_SUBAGENTS_URL = "https://learn.chatgpt.com/docs/agent-configuration/subagents";
export const CODEX_RULES_URL = "https://learn.chatgpt.com/docs/agent-configuration/rules";
export const CODEX_CONFIG_BASIC_URL = "https://learn.chatgpt.com/docs/config-file/config-basic";
export const CODEX_CONFIG_REFERENCE_URL = "https://learn.chatgpt.com/docs/config-file/config-reference";
export const CODEX_CONFIG_SAMPLE_URL = "https://learn.chatgpt.com/docs/config-file/config-sample";
export const CODEX_BUILD_SKILLS_URL = "https://learn.chatgpt.com/docs/build-skills";
export const CODEX_SKILLS_PLUGINS_URL = "https://learn.chatgpt.com/docs/skills-and-plugins";
export const CODEX_MCP_URL = "https://learn.chatgpt.com/docs/extend/mcp";
export const CODEX_DEV_COMMANDS_URL = "https://learn.chatgpt.com/docs/developer-commands";
export const CODEX_SDK_URL = "https://learn.chatgpt.com/docs/codex-sdk";
export const CODEX_MODELS_URL = "https://learn.chatgpt.com/docs/models";
export const CODEX_SECURITY_URL = "https://learn.chatgpt.com/docs/agent-approvals-security";
export const CODEX_CLOUD_ENV_URL = "https://learn.chatgpt.com/docs/environments/cloud-environments";
export const CODEX_WORKTREES_URL = "https://learn.chatgpt.com/docs/environments/git-worktrees";
export const CODEX_LOCAL_ENV_URL = "https://learn.chatgpt.com/docs/environments/local-environment";
export const CODEX_CODE_REVIEW_URL = "https://learn.chatgpt.com/docs/code-review";
export const CODEX_NONINTERACTIVE_URL = "https://learn.chatgpt.com/docs/non-interactive-mode";
export const CODEX_HOOKS_URL = "https://learn.chatgpt.com/docs/hooks";
export const CODEX_AUTH_URL = "https://learn.chatgpt.com/docs/auth";
export const CODEX_FEATURES_URL = "https://learn.chatgpt.com/docs/features";
export const CODEX_AUTOMATIONS_URL = "https://learn.chatgpt.com/docs/automations";
export const CODEX_PRICING_URL = "https://learn.chatgpt.com/docs/pricing";
export const CODEX_CONFIGURATION_URL = "https://learn.chatgpt.com/docs/configuration";
export const CODEX_CUSTOMIZATION_URL = "https://learn.chatgpt.com/docs/customization/overview";
export const CODEX_MEMORIES_URL = "https://learn.chatgpt.com/docs/customization/memories";
export const CODEX_WORKING_AGENTS_URL = "https://learn.chatgpt.com/docs/working-with-agents";
export const CODEX_GITHUB_ACTION_URL = "https://learn.chatgpt.com/docs/github-action";
export const CODEX_GLOSSARY_URL = "https://learn.chatgpt.com/docs/glossary";
export const CODEX_FEATURE_MATURITY_URL = "https://learn.chatgpt.com/docs/feature-maturity";
export const CODEX_CHANGELOG_URL = "https://learn.chatgpt.com/docs/changelog";
export const CODEX_GH_REVIEW_URL = "https://learn.chatgpt.com/docs/third-party/github";

export interface CodexOverview {
  name: string;
  provider: string;
  tagline: string;
  summary: string;
  keyPoints: string[];
  docUrl: string;
}

export const codexOverview: CodexOverview = {
  name: "Codex",
  provider: "OpenAI",
  tagline: "ターミナル・IDE・デスクトップ・クラウドで動く OpenAI のコーディングエージェント",
  summary:
    "Codex は OpenAI のコーディングエージェントです。ChatGPT の各プラン（Free / Go / Plus / Pro / Business / Edu / Enterprise）に含まれ、ターミナルの CLI、IDE 拡張機能、ChatGPT デスクトップアプリ、クラウド（Web）といった複数のサーフェスから、コードの調査・編集・コマンド実行・レビューを任せられます。プロジェクトへの指示は AGENTS.md に書き、実行時の安全は OS レベルのサンドボックスと承認ポリシーで制御します。",
  keyPoints: [
    "ChatGPT プランに含まれ、ChatGPT Work と料金・クレジット・利用上限を共有する",
    "CLI・IDE 拡張機能・デスクトップアプリ・クラウド（Web / モバイル）から利用できる",
    "プロジェクト固有の指示は AGENTS.md に書き、階層的にマージして読み込む",
    "既定ではネットワーク無効・書き込みはワークスペース内に制限され、承認ポリシーで制御する",
    "Skills（SKILL.md）とプラグインでワークフローを再利用・配布できる",
    "サブエージェントの並列実行、Git ワークツリー、スケジュールタスク、SDK / GitHub Action による自動化に対応する",
  ],
  docUrl: CODEX_CLOUD_URL,
};

export type SurfaceId = "cli" | "ide" | "cloud" | "app" | "mobile";

export interface CodexSurface {
  id: SurfaceId;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  highlights: string[];
  recommendedFor: string;
  docUrl: string;
}

export const codexSurfaces: CodexSurface[] = [
  {
    id: "cli",
    name: "Codex CLI",
    badge: "ターミナル",
    tagline: "ターミナルからコードを調査・編集・実行する",
    description:
      "ローカルリポジトリに対して、ファイルの調査、編集、すでにインストールされているツールの実行をターミナルから行えます。対話型 TUI に加え、スクリプトや CI 向けの codex exec（非対話モード）も同じ CLI から使えます。",
    highlights: [
      "対話型 TUI でタスクを依頼し、変更を確認しながら進める",
      "codex exec で CI やスクリプトに組み込める",
      "スラッシュコマンド（/model、/permissions、/review など）でセッションを制御する",
      "macOS / Linux 向けのスタンドアロンインストーラで導入する",
    ],
    recommendedFor: "ターミナル中心に開発し、自動化まで一気通貫で扱いたい方",
    docUrl: CODEX_CLI_URL,
  },
  {
    id: "ide",
    name: "IDE 拡張機能",
    badge: "エディタ",
    tagline: "開いているコードの文脈のままエディタ内で使う",
    description:
      "エディタの隣で Codex を使う拡張機能です。開いているファイルや選択範囲をプロンプトの文脈に取り込み、編集をその場でレビューできます。長い作業はほかのサーフェスへ引き継ぐこともできます。",
    highlights: [
      "開いているファイルや選択範囲を文脈として渡せる",
      "編集結果をエディタ内でレビューできる",
      "設定は CLI と同じ config.toml を共有する",
      "/ide で IDE の文脈を次のプロンプトへ取り込める",
    ],
    recommendedFor: "エディタから離れずに AI とペアで作業したい方",
    docUrl: CODEX_IDE_URL,
  },
  {
    id: "cloud",
    name: "Codex Cloud（Web）",
    badge: "クラウド",
    tagline: "クラウド環境にタスクを任せ、結果をレビューする",
    description:
      "バグ調査から機能実装まで、コーディングタスクをクラウドで実行します。各タスクは専用のワークスペースを持ち、PC がスリープしている間も作業を継続します。変更の確認や追加指示、コミットやプルリクエストの作成は Web・モバイル・デスクトップアプリから行えます。",
    highlights: [
      "リポジトリなしでも、デフォルト環境ですぐにタスクを開始できる",
      "再利用可能なクラウド環境（依存・ツール・ネットワーク設定）を公開して共有できる",
      "接続した GitHub / GitLab アカウントのリポジトリをチェックアウトできる",
      "CLI からも codex cloud でクラウドタスクを投入・確認できる",
    ],
    recommendedFor: "時間のかかるタスクを任せて結果だけレビューしたい方",
    docUrl: CODEX_CLOUD_URL,
  },
  {
    id: "app",
    name: "デスクトップアプリ",
    badge: "デスクトップ",
    tagline: "ChatGPT アプリの中でプロジェクトと長時間タスクを管理する",
    description:
      "ChatGPT デスクトップアプリ（macOS / Windows / Linux）の中で Codex を使えます。複数のプロジェクトや長時間タスクを並行して進め、生成されたドキュメントやファイルも同じワークスペースで確認できます。",
    highlights: [
      "プロジェクトごとにチャットと作業を整理できる",
      "Git ワークツリーを使った並行作業に対応する",
      "スケジュールタスクをチャット内で設定できる",
      "クイックスタートはインストール→サインイン→作業場所の選択→最初のメッセージの 4 手順",
    ],
    recommendedFor: "複数の案件を並行して回し、進捗を一元管理したい方",
    docUrl: CODEX_APP_URL,
  },
  {
    id: "mobile",
    name: "モバイル（iOS）",
    badge: "モバイル",
    tagline: "外出先からクラウドタスクの開始・承認・レビューを行う",
    description:
      "モバイルでは Codex を開いてクラウドタスクを開始できます。接続したコンピュータ上のワークツリーチャットについても、開始・指示・承認・レビューをモバイルアプリから行えます（ワークツリー自体は接続先のコンピュータ上で動きます）。",
    highlights: [
      "モバイルからクラウドタスクを開始できる",
      "接続したコンピュータのワークツリー作業を承認・レビューできる",
      "Plus プランでは iOS での Codex 利用が含まれる",
    ],
    recommendedFor: "移動中にタスクを回し、承認だけ済ませたい方",
    docUrl: CODEX_CLOUD_URL,
  },
];

export interface CodexModel {
  id: string;
  name: string;
  modelId: string;
  positioning: string;
  contextNote?: string;
  docUrl: string;
}

export const codexModels: CodexModel[] = [
  {
    id: "gpt-6-2-astra",
    name: "GPT-6.2 Astra",
    modelId: "gpt-6.2-astra",
    positioning:
      "最も要求の高い作業向け。コード・アプリ・調査にまたがる持続的な推論が必要な、難易度の高いエンドツーエンドの作業に選ぶ（公式の推奨モデル）。",
    contextNote: "最大 1M トークン（Codex での既定は 272,000 トークン）",
    docUrl: CODEX_MODELS_URL,
  },
  {
    id: "gpt-6-2-sol",
    name: "GPT-6.2 Sol",
    modelId: "gpt-6.2-sol",
    positioning:
      "日常のコーディング・執筆・複数ソースを扱う作業向け。Standard 速度では GPT-6.2 Astra よりトークンあたりのクレジット消費が少ない。",
    contextNote: "最大 1M トークン（Codex での既定は 500,000 トークン）",
    docUrl: CODEX_MODELS_URL,
  },
  {
    id: "gpt-6-astra",
    name: "GPT-6 Astra",
    modelId: "gpt-6-astra",
    positioning:
      "推論とコンピュータ利用を組み合わせ、コード・アプリ・調査にまたがる複雑な作業に取り組むモデル。",
    docUrl: CODEX_MODELS_URL,
  },
  {
    id: "gpt-6-1-sol",
    name: "GPT-6.1 Sol",
    modelId: "gpt-6.1-sol",
    positioning:
      "GPT-6 Astra に近い性能を低コストで発揮する。コード・アプリ・ドキュメントにまたがる、繰り返しの長時間作業に向く。",
    contextNote: "Codex での既定コンテキストは 500,000 トークン",
    docUrl: CODEX_MODELS_URL,
  },
  {
    id: "gpt-6-1-terra",
    name: "GPT-6.1 Terra",
    modelId: "gpt-6.1-terra",
    positioning:
      "高速で効率的なモデル。明確な執筆、視覚理解、コンピュータ利用に向く。利用には Codex CLI 0.159.0 以降が必要。",
    docUrl: CODEX_MODELS_URL,
  },
  {
    id: "gpt-6-luna",
    name: "GPT-6 Luna",
    modelId: "gpt-6-luna",
    positioning:
      "最も効率的なモデル。要約・抽出・焦点を絞ったコーディングなど、焦点のはっきりした大量のタスク向け。Free / Go プランではデスクトップアプリで Standard 速度の Luna が案内されている。",
    docUrl: CODEX_MODELS_URL,
  },
];

export const codexModelsNote =
  "推論努力（reasoning effort）はモデルごとに調整でき、高いほど複雑なタスクの品質が上がる一方、時間とトークンを多く使います。Max は単一タスクにより長い推論時間を割くモード、Ultra はサブエージェントを使って複雑な作業を加速するモードです。より長いコンテキストが必要な場合は config.toml の model_context_window で設定します（いずれも公式 Models ページの記載）。";

export interface UsageComparisonRow {
  surface: string;
  entryPoint: string;
  scope: string;
  bestUseCase: string;
}

export const usageComparison: UsageComparisonRow[] = [
  {
    surface: "Codex CLI",
    entryPoint: "ターミナルで codex を実行",
    scope: "ローカルリポジトリとローカルツール",
    bestUseCase: "調査・編集・コマンド実行と codex exec による自動化",
  },
  {
    surface: "IDE 拡張機能",
    entryPoint: "エディタ内の Codex パネル",
    scope: "開いているファイルと選択範囲の文脈",
    bestUseCase: "書きながらのリファクタや、その場でのレビュー",
  },
  {
    surface: "Codex Cloud（Web）",
    entryPoint: "ChatGPT で Work in > Cloud を選択",
    scope: "クラウド環境と接続したリポジトリ",
    bestUseCase: "長時間タスクの委託と結果レビュー",
  },
  {
    surface: "デスクトップアプリ",
    entryPoint: "ChatGPT アプリで Codex を選択",
    scope: "ローカルプロジェクトとワークツリー",
    bestUseCase: "複数プロジェクト・長時間タスクの並行管理",
  },
  {
    surface: "モバイル（iOS）",
    entryPoint: "モバイルアプリで Codex を開く",
    scope: "クラウドタスクと接続先コンピュータ",
    bestUseCase: "外出先からのタスク開始・承認・レビュー",
  },
];

export type FeatureCategory =
  | "すべて"
  | "実行環境"
  | "カスタマイズ・指示"
  | "連携・拡張"
  | "セキュリティ・権限"
  | "自動化・運用";

export interface CodexFeature {
  id: string;
  category: Exclude<FeatureCategory, "すべて">;
  name: string;
  shortcutOrSyntax?: string;
  summary: string;
  details: string[];
  practicalTip: string;
  docUrl: string;
}

export const codexFeatures: CodexFeature[] = [
  {
    id: "agents-md",
    category: "カスタマイズ・指示",
    name: "AGENTS.md（カスタム指示）",
    shortcutOrSyntax: "/init",
    summary:
      "Codex は作業を始める前に AGENTS.md を読み込みます。グローバルな指針とプロジェクト固有の上書きを重ねることで、どのリポジトリを開いても一貫した前提でタスクを始められます。",
    details: [
      "グローバル範囲は Codex ホーム（既定は ~/.codex）の AGENTS.md、プロジェクト範囲はプロジェクトルートから現在のディレクトリまでを走査して読み込む",
      "現在のディレクトリに近いファイルほど後ろに連結され、優先される。各ディレクトリでは AGENTS.override.md が AGENTS.md より優先される",
      "連結サイズの上限は project_doc_max_bytes（既定 32 KiB）。/init で現在のディレクトリに AGENTS.md の雛形を生成できる",
      "コードレビューの観点は、対象コードに最も近い AGENTS.md の Code Review Rules セクションに書く",
    ],
    practicalTip:
      "必ず守らせたいチームルールは AGENTS.md に集約し、メモリ任せにしないのが公式の推奨です。",
    docUrl: CODEX_AGENTS_MD_URL,
  },
  {
    id: "config-toml",
    category: "カスタマイズ・指示",
    name: "config.toml と設定の優先順位",
    shortcutOrSyntax: "~/.codex/config.toml",
    summary:
      "個人の既定値は ~/.codex/config.toml に置き、プロジェクト用に .codex/config.toml で上書きできます。CLI と IDE 拡張機能は同じ設定レイヤーを共有します。",
    details: [
      "解決順序は CLI フラグと --config 上書き → プロジェクト設定（ルートから現在のディレクトリへ、近い方が優先）→ プロファイル → ユーザー設定 → システム設定 → 組み込み既定値",
      "プロジェクトの .codex/ レイヤーは、そのプロジェクトを信頼した場合にのみ読み込まれる",
      "既定モデル、承認ポリシー、サンドボックス、MCP サーバーなどを設定できる",
      "組織の管理者は requirements.toml で approval_policy = \"never\" などを禁止する制約を課せる",
    ],
    practicalTip:
      "共有したい既定値は config.toml に置き、プロファイルファイルには差分だけを書くと管理が楽になります。",
    docUrl: CODEX_CONFIG_BASIC_URL,
  },
  {
    id: "skills",
    category: "カスタマイズ・指示",
    name: "Skills（SKILL.md）",
    shortcutOrSyntax: "/skills または $ で言及",
    summary:
      "スキルは、指示・リソース・任意のスクリプトをまとめた再利用可能なワークフローの作成形式です。ChatGPT と Codex の両方で使え、オープンな Agent Skills 標準に基づきます。",
    details: [
      "スキルは SKILL.md を含むディレクトリで、SKILL.md には name と description が必須。scripts / references / assets を同梱できる",
      "段階的開示の仕組みで、最初は名前と説明だけが提示され、使うと判断したときに SKILL.md 全文が読み込まれる",
      "明示的な呼び出し（Codex では /skills や $ での言及）と、タスクが説明文に一致したときの暗黙的な呼び出しの 2 通りがある",
      "単体のスキルはデスクトップアプリ、Codex CLI、IDE 拡張機能で利用できる",
    ],
    practicalTip:
      "暗黙のマッチングは description に依存するため、用途とトリガーになる語句を簡潔に前置きして書くのが公式の助言です。",
    docUrl: CODEX_BUILD_SKILLS_URL,
  },
  {
    id: "memories",
    category: "カスタマイズ・指示",
    name: "ローカルメモリ",
    summary:
      "メモリは、以前の作業の文脈を将来の作業へ引き継ぐ仕組みです。ローカルの Codex クライアントは ChatGPT のメモリとは別の、ローカル専用のメモリストアと制御を持ちます。",
    details: [
      "デスクトップアプリや CLI では /memories で、そのチャットがメモリを使えるか・将来のメモリの入力になるかを制御できる",
      "Settings > Personalization の Enable Codex memories でマシン単位の有効・無効を切り替え、ストアの削除もできる",
      "IDE 拡張機能は接続先 Codex ホストのローカルメモリストアを使う",
      "必ず適用したいチーム指針はメモリではなく AGENTS.md やチェックインしたドキュメントに置く",
    ],
    practicalTip:
      "メモリは「思い出すための層」と位置づけ、ルールの正本は AGENTS.md に置くのが安全です。",
    docUrl: CODEX_MEMORIES_URL,
  },
  {
    id: "subagents",
    category: "実行環境",
    name: "サブエージェント",
    shortcutOrSyntax: "/subagents",
    summary:
      "専門化したエージェントを並列に起動し、結果を 1 つの応答に集約するワークフローです。コードベース探索や多段階の機能実装など、並列化しやすい複雑なタスクに向きます。",
    details: [
      "現在の Codex リリースではサブエージェントワークフローが既定で有効。デスクトップアプリ、CLI、IDE 拡張機能で活動が表示される",
      "ローカルクライアントでは、タスクごとにモデル設定や指示の異なるカスタムエージェントを定義できる",
      "Ultra では、並列エージェントが速度や品質を大きく改善する場合に能動的に委任される",
      "各サブエージェントがモデルとツールの作業を行うため、単一エージェントよりトークン消費は増える",
    ],
    practicalTip:
      "独立性の高い探索や検証を分けると効果的です。依存し合う作業は 1 つのエージェントに任せましょう。",
    docUrl: CODEX_SUBAGENTS_URL,
  },
  {
    id: "cloud-environments",
    category: "実行環境",
    name: "クラウド環境",
    summary:
      "クラウドタスクの実行基盤です。リポジトリ・依存・ツールを含むセットアップを「環境」として公開し、複数のタスクで再利用できます。各タスクの作業状態は分離されます。",
    details: [
      "リポジトリを選ぶと、Codex が何をインストールしどう構成すべきかを調べ、確認を経て環境を公開できる",
      "パッケージレジストリや API、私有サービスへのアクセスは、ネットワーク設定と環境のシークレットで与える",
      "環境変数やネットワークシークレットは環境設定で管理する",
      "デフォルト環境が使える場合は、リポジトリを選ばずにタスクを開始できる",
    ],
    practicalTip:
      "同じセットアップで何度もタスクを回すなら、早めに環境を公開して再利用するのが効率的です。",
    docUrl: CODEX_CLOUD_ENV_URL,
  },
  {
    id: "worktrees",
    category: "実行環境",
    name: "Git ワークツリー並行実行",
    shortcutOrSyntax: "/worktree",
    summary:
      "Git ワークツリーを使い、同じプロジェクトで複数の独立したチャットを干渉なく並行実行できます。リポジトリとワークツリーはプロジェクトのあるコンピュータ上に残ります。",
    details: [
      "ワークツリーは Git リポジトリ内のプロジェクトでのみ使える（Git の worktree 機能を利用）",
      "Handoff でチャットを Local と Worktree の間で移動でき、Git 操作は Codex が処理する",
      "Git リポジトリでは、スケジュールタスクは専用のバックグラウンドワークツリーで実行され、進行中の作業と衝突しない",
      "モバイルアプリからも、接続したコンピュータ上のワークツリーチャットを開始・承認・レビューできる",
    ],
    practicalTip:
      "前面の作業を止めたくないときは、新しいチャットをワークツリーで開始すると安全に並行できます。",
    docUrl: CODEX_WORKTREES_URL,
  },
  {
    id: "code-review",
    category: "実行環境",
    name: "コードレビュー",
    shortcutOrSyntax: "@codex review / codex review",
    summary:
      "プルリクエストの理解、問題の調査、レビュー反馈の準備に使えます。デスクトップアプリの Code Review では PR の説明・変更ファイル・コメント・チェックを並べて確認できます。",
    details: [
      "GitHub のコードレビューは一般提供中。自動レビューを有効にすると、PR を開く前に Codex がレビューできる",
      "GitHub では @codex review でクラウドレビューをトリガーできる",
      "ローカルでは codex review で非対話レビュー、セッション内では /review で変更をレビューできる",
      "レビューの観点は AGENTS.md の Code Review Rules でリポジトリごとにカスタマイズできる",
    ],
    practicalTip:
      "フォーマットや lint のチェックは CI に任せ、AGENTS.md のルールには「何を問題として flag するか」と安全な代替案を書くのが公式の助言です。",
    docUrl: CODEX_CODE_REVIEW_URL,
  },
  {
    id: "mcp",
    category: "連携・拡張",
    name: "MCP（Model Context Protocol）",
    shortcutOrSyntax: "codex mcp / /mcp",
    summary:
      "MCP を使うと、ChatGPT と Codex が他のシステムのツールや情報を利用できます。MCP サーバーが利用可能なツールを提示し、そのリクエストを処理します。",
    details: [
      "CLI では codex mcp で ~/.codex/config.toml に保存された MCP サーバーの登録を管理する",
      "セッション内では /mcp で、Codex が呼び出せる外部ツールの一覧を確認できる",
      "MCP 接続はプラグインとしてパッケージ化し、チームへ配布することもできる",
      "破壊的な注釈を広告するアプリ / MCP ツールの呼び出しは、常に承認が必要になる",
    ],
    practicalTip:
      "接続前に、そのサーバーがどの記録や操作にアクセスするかを確認しましょう。アクセス範囲はサーバー側の API 接続が決めます。",
    docUrl: CODEX_MCP_URL,
  },
  {
    id: "plugins",
    category: "連携・拡張",
    name: "プラグイン",
    shortcutOrSyntax: "codex plugin / /plugins",
    summary:
      "プラグインは、再利用可能なスキルやコネクターを配布する仕組みです。ChatGPT と Codex で共有されるユニバーサルプラグインディレクトリを通じて配布されます。",
    details: [
      "プラグインは ChatGPT の Web・デスクトップ・モバイルの Chat と Work、デスクトップアプリの Codex、Codex CLI で動作する",
      "CLI では codex plugin でマーケットプレイスからのインストール・一覧・削除を管理する",
      "セッション内では /plugins で導入済みと発見可能なプラグインを閲覧できる",
      "ワークフロー自体はスキルとして設計し、人にインストールさせたいときにプラグインとしてパッケージ化する",
    ],
    practicalTip:
      "まずスキルとして作って試し、配布したくなった段階でプラグイン化するのが公式の進め方です。",
    docUrl: CODEX_SKILLS_PLUGINS_URL,
  },
  {
    id: "hooks",
    category: "連携・拡張",
    name: "Hooks（ライフサイクルフック）",
    summary:
      "エージェントのループの各時点でスクリプトや MCP ツールを実行する拡張フレームワークです。ログ収集、秘密情報の混入チェック、検証の強制などに使えます。",
    details: [
      "ターン中のイベントには PreToolUse、PermissionRequest、PostToolUse、PreCompact、PostCompact、UserPromptSubmit、SubagentStop、Stop などがある",
      "同じイベントに一致する複数のフックはすべて実行され、コマンドフックは並行して起動する",
      "管理下にないフックは、実行前にレビューして信頼する必要がある",
      "セッション内では /hooks で設定済みフックの確認・信頼・無効化ができる",
    ],
    practicalTip:
      "「ターン終了時に必ず検証チェックを走らせる」のような組織標準の強制に使うと、指示の書き忘れに左右されません。",
    docUrl: CODEX_HOOKS_URL,
  },
  {
    id: "sandbox-approvals",
    category: "セキュリティ・権限",
    name: "サンドボックスと承認",
    shortcutOrSyntax: "/permissions",
    summary:
      "Codex の安全制御は 2 層です。サンドボックスモードが「技術的に何ができるか」を、承認ポリシーが「いつ確認のために止まるか」を決めます。",
    details: [
      "既定ではネットワークアクセスは無効で、ローカルでは OS が強制するサンドボックスにより書き込みは通常ワークスペース内に制限される",
      "Auto プリセット（--sandbox workspace-write --ask-for-approval on-request）では、作業ディレクトリ内の読み取り・編集・コマンド実行は自動で行われる",
      "ワークスペース外の編集やネットワークが必要なコマンドでは承認を求める。変更したくない相談だけなら /permissions で読み取り専用に切り替える",
      "sandbox_mode には read-only、workspace-write、danger-full-access があり、danger-full-access は制御された環境でのみ使う",
    ],
    practicalTip:
      "自動化では「必要な最小の権限」を明示設定するのが公式の原則です。danger-full-access は隔離された CI ランナーやコンテナに限定しましょう。",
    docUrl: CODEX_SECURITY_URL,
  },
  {
    id: "rules",
    category: "セキュリティ・権限",
    name: "Rules（実行ポリシー）",
    shortcutOrSyntax: "prefix_rule",
    summary:
      "サンドボックスの外で実行できるコマンドを制御する仕組みです。.rules ファイルにプレフィックス単位のルールを書き、プロンプト表示や許可の判断に使います（実験的機能）。",
    details: [
      "アクティブな設定レイヤーの隣の rules/ フォルダに .rules ファイルを作る（例: ~/.codex/rules/default.rules）",
      "prefix_rule にコマンドのプレフィックス（pattern）と、一致したときの decision（例: prompt）を書く",
      "codex execpolicy check で、保存前にルールファイルの判断結果を確認できる（プレビュー）",
      "Rules は実験的機能で、変更される可能性がある",
    ],
    practicalTip:
      "「特定コマンドだけは必ず確認する」という線引きを、承認ポリシー全体を厳しくせずに実現できます。",
    docUrl: CODEX_RULES_URL,
  },
  {
    id: "auth",
    category: "セキュリティ・権限",
    name: "認証とデータ取り扱い",
    shortcutOrSyntax: "codex login",
    summary:
      "OpenAI モデルを使う場合のサインインは 2 通りです。ChatGPT でサインインするサブスクリプション利用と、API キーでサインインする従量課金利用があります。",
    details: [
      "デスクトップアプリ、CLI、IDE 拡張機能はローカル作業で両方のサインイン方法に対応する。Codex Cloud は ChatGPT サインインが必須",
      "ChatGPT サインイン時は、ワークスペースの権限、RBAC、Enterprise の保持・居住地設定が適用される",
      "API キー利用時は API 組織の保持・データ共有設定が適用され、GitHub コードレビューや Slack などのクラウド機能は使えない",
      "codex login はフラグなしでブラウザによる ChatGPT の OAuth フローを開く。codex logout で保存済み資格情報を削除する",
    ],
    practicalTip:
      "CI など共有環境での自動化には API キー、日常の対話作業には ChatGPT サインイン、と使い分けると管理が明確になります。",
    docUrl: CODEX_AUTH_URL,
  },
  {
    id: "exec-mode",
    category: "自動化・運用",
    name: "非対話モード（codex exec）",
    shortcutOrSyntax: "codex exec",
    summary:
      "対話型 TUI を開かずに、スクリプトや CI から Codex を実行するモードです。パイプライン組み込みや、出力の受け渡しに向きます。",
    details: [
      "実行中は進捗が stderr に流れ、標準出力には最終メッセージだけが印字されるため、リダイレクトやパイプが簡単",
      "既定では読み取り専用サンドボックスで動き、編集を許可する場合は --sandbox workspace-write を明示する",
      "--ephemeral を付けるとセッションのロールアウトファイルをディスクに残さない",
      "標準入力をパイプしつつプロンプト引数も渡すと、プロンプトが指示、パイプ内容が追加の文脈として扱われる",
    ],
    practicalTip:
      "リリースノート生成のような定型作業は、codex exec の出力をそのままファイルへ流すと小さく自動化できます。",
    docUrl: CODEX_NONINTERACTIVE_URL,
  },
  {
    id: "sdk",
    category: "自動化・運用",
    name: "Codex SDK",
    shortcutOrSyntax: "@openai/codex-sdk",
    summary:
      "ローカルの Codex エージェントをプログラムから制御するための SDK です。CI/CD への組み込み、自作エージェントとの連携、内製ツールへの組み込みに使います。",
    details: [
      "TypeScript ライブラリはサーバー側で使い、Node.js 18 以降が必要。npm install @openai/codex-sdk で導入する",
      "スレッドを開始し、run() でプロンプトを実行する。同じスレッドへの継続や、スレッド ID を指定した再開もできる",
      "認証・会話履歴・承認・ストリーミングイベントを扱うカスタムクライアントには Codex app server を使う",
      "旧来の codex mcp-server コマンドは廃止され、既存の統合は app server への移行が案内されている",
    ],
    practicalTip:
      "単発の自動化なら codex exec、状態を持つ対話的な統合なら SDK / app server、と使い分けましょう。",
    docUrl: CODEX_SDK_URL,
  },
  {
    id: "scheduled-tasks",
    category: "自動化・運用",
    name: "スケジュールタスク",
    summary:
      "繰り返しのタスクをバックグラウンドで定期実行する仕組みです。スキルと組み合わせて、より複雑な定期作業にも使えます。",
    details: [
      "デスクトップアプリでは、ローカルプロジェクトを対象に、プロジェクトディレクトリまたは隔離されたワークツリーで実行できる（PC の電源とアプリの起動が必要）",
      "Web で作成したタスクはアップロードした文脈や接続ツールを使えるが、PC 上のフォルダでは直接作業できない",
      "Codex CLI には Scheduled の管理インターフェースがなく、Web やアプリで管理する",
      "実行中・一時停止・完了のタスクと最近の実行は Scheduled で確認できる",
    ],
    practicalTip:
      "定期実行するタスクほど、対象範囲と権限を小さく固定し、結果レビューの習慣とセットで運用しましょう。",
    docUrl: CODEX_AUTOMATIONS_URL,
  },
  {
    id: "github-action",
    category: "自動化・運用",
    name: "GitHub Action と GitHub 連携",
    summary:
      "CI から Codex を実行するための GitHub Action が公式に提供されています。GitHub のプルリクエストレビュー連携と合わせて、開発フローへ組み込めます。",
    details: [
      "GitHub Action を使うと、ワークフローの中で Codex にタスクを実行させられる",
      "API キー利用は CI のような共有環境での自動化に向くと公式 Pricing ページで案内されている",
      "PR レビュー連携では、自動レビューの有効化や @codex review によるトリガーが使える",
      "レビューの観点は AGENTS.md の Code Review Rules でリポジトリごとに調整できる",
    ],
    practicalTip:
      "CI で使うキーの権限は対象リポジトリに絞り、実行するタスクの範囲もワークフロー側で固定しておきましょう。",
    docUrl: CODEX_GITHUB_ACTION_URL,
  },
];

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

export const practicalExamples: PracticalExample[] = [
  {
    id: "repo-survey",
    category: "調査・設計",
    title: "リポジトリ構造の調査とリスク洗い出し",
    scene:
      "初めて触るリポジトリで、全体像と手を付ける前に知っておくべきリスクを短時間で把握したい場面。",
    usedFeatures: ["Codex CLI", "codex exec", "読み取り専用サンドボックス"],
    prompt:
      "このリポジトリの構造を要約し、リスクの高い領域を 5 つ挙げてください。各リスクには根拠となるファイルパスを添えてください。変更は行わないでください。",
    workflowSteps: [
      "読み取り専用の前提でセッションを開始し、調査だけを行う",
      "ディレクトリ構成と主要モジュールの責務を要約させる",
      "リスク領域をファイルパス付きで列挙させる",
      "気になる領域を追加の質問で深掘りする",
    ],
    checkPoints: [
      "挙げられたファイルパスが実在し、説明と一致するか",
      "変更が発生していないか（diff が空であること）",
    ],
  },
  {
    id: "cross-service-bug",
    category: "調査・設計",
    title: "サービスをまたぐバグの追跡と修正",
    scene:
      "複数サービスにまたがる不具合で、原因の切り分けから修正・テストまでを一貫して任せたい場面。公式 Models ページでも GPT-6.2 Astra の使いどころとして紹介されている進め方です。",
    usedFeatures: ["GPT-6.2 Astra", "サブエージェント", "テスト実行"],
    prompt:
      "この不具合は API サービスとワーカーの両方に関係していそうです。まず両方のログとコードを調査して原因を特定し、修正案を示してから実装し、関連テストを実行してください。",
    workflowSteps: [
      "調査フェーズでは読み取り中心に進め、原因の仮説を提示させる",
      "修正前に /plan で実行計画を確認する",
      "修正を実装し、関連テストを実行させる",
      "/diff で変更範囲を確認してから取り込む",
    ],
    checkPoints: [
      "原因の説明がログやコードの実物と一致するか",
      "テストが実際に実行され、結果が示されているか",
    ],
  },
  {
    id: "hooks-refactor",
    category: "実装・リファクタ",
    title: "コンポーネントの Hooks 化リファクタ",
    scene:
      "クラスコンポーネントを関数コンポーネントへ移行したい場面。Codex CLI 公式ページのデモでも使われている依頼の形です。",
    usedFeatures: ["IDE 拡張機能", "/diff", "テスト実行"],
    prompt:
      "Dashboard コンポーネントを React Hooks を使う形にリファクタしてください。公開している props の型と見た目の挙動は変えず、既存テストが通ることを確認してください。",
    workflowSteps: [
      "IDE で対象ファイルを開き、文脈として渡して依頼する",
      "変更案を確認し、必要な修正を対話で調整する",
      "既存テストを実行して回帰がないことを確認する",
      "/diff で最終差分を確認する",
    ],
    checkPoints: [
      "props の型や公開インターフェースが変わっていないか",
      "テスト結果が提示され、失敗が残っていないか",
    ],
  },
  {
    id: "flaky-test-fix",
    category: "テスト・レビュー",
    title: "不安定なリトライ処理のテスト修正",
    scene:
      "リトライ回りのテストが不安定（flaky）で、原因が実装かテストか分からない場面。IDE 拡張機能の公式デモでも扱われている題材です。",
    usedFeatures: ["IDE 拡張機能", "サブエージェント", "テスト実行"],
    prompt:
      "リトライ処理のテストが不安定です。再現条件を特定し、実装とテストのどちらに問題があるか切り分けてから修正してください。修正後はテストを複数回実行して安定したことを示してください。",
    workflowSteps: [
      "対象の実装ファイルとテストファイルを文脈として渡す",
      "再現手順と切り分け結果を提示させる",
      "修正を実装し、テストを繰り返し実行させる",
      "変更の意図が伝わるよう、修正理由を要約させる",
    ],
    checkPoints: [
      "切り分けの根拠（再現条件）が具体的に示されているか",
      "複数回実行で安定した証跡があるか",
    ],
  },
  {
    id: "pr-review-rules",
    category: "テスト・レビュー",
    title: "Code Review Rules によるレビュー観点の固定",
    scene:
      "チーム固有のレビュー観点を、人の注意力に頼らず毎回同じ基準でチェックしたい場面。",
    usedFeatures: ["コードレビュー", "AGENTS.md", "@codex review"],
    prompt:
      "このプルリクエストをレビューしてください。特に AGENTS.md の Code Review Rules に挙げた観点については、該当箇所をファイルと行で示してください。",
    workflowSteps: [
      "対象コードに最も近い AGENTS.md に Code Review Rules を書く",
      "PR に対して自動レビューまたは @codex review でレビューを実行する",
      "指摘を Changes で差分と並べて確認する",
      "ルールの過不足があれば AGENTS.md を更新する",
    ],
    checkPoints: [
      "ルールに挙げた観点がすべて確認されているか",
      "指摘がファイル・行レベルで具体的か",
    ],
  },
  {
    id: "ci-release-notes",
    category: "自動化・標準化",
    title: "codex exec でリリースノート生成を自動化",
    scene:
      "リリースのたびに同じ形式で変更概要を作る定型作業を、CI やスクリプトへ寄せたい場面。公式の非対話モードページでも紹介されている使い方です。",
    usedFeatures: ["codex exec", "読み取り専用サンドボックス", "標準出力のパイプ"],
    prompt:
      "codex exec \"直近 10 件のコミットからリリースノートを生成してください\" | tee release-notes.md",
    workflowSteps: [
      "読み取り専用サンドボックスのまま実行できる形にする",
      "標準出力（最終メッセージのみ）をファイルへ流す",
      "生成物を人が確認してから公開フローへ渡す",
      "定期実行したい場合はスケジュールタスクや CI へ組み込む",
    ],
    checkPoints: [
      "コミット範囲と生成内容が一致しているか",
      "書き込み権限を与えていないか（読み取り専用のままか）",
    ],
  },
  {
    id: "agents-md-rollout",
    category: "自動化・標準化",
    title: "/init から始める AGENTS.md のチーム標準化",
    scene:
      "チームで Codex の前提をそろえ、レビュー観点や検証コマンドをリポジトリに固定したい場面。",
    usedFeatures: ["/init", "AGENTS.md", "config.toml"],
    prompt:
      "/init で AGENTS.md の雛形を作ったあと、このリポジトリの検証コマンド（lint とテスト）と、プルリクエスト前の約束事を追記してください。サービス固有のルールは、そのサービスのディレクトリに AGENTS.override.md として置いてください。",
    workflowSteps: [
      "/init で雛形を生成し、リポジトリの実態に合わせて編集する",
      "個人の既定値は ~/.codex/AGENTS.md、共有ルールはリポジトリ側に分ける",
      "codex に「現在の指示を要約して」と頼み、読み込まれた内容を確認する",
      "Code Review Rules を追加し、レビューで効いているか試す",
    ],
    checkPoints: [
      "連結上限（既定 32 KiB）に収まっているか",
      "上書きファイルの配置が意図した階層になっているか",
    ],
  },
];

export interface CommandItem {
  surface: "CLI（シェル）" | "セッション（スラッシュコマンド）";
  keysOrCommand: string;
  action: string;
  notes: string;
}

export const codexCommands: CommandItem[] = [
  { surface: "CLI（シェル）", keysOrCommand: "codex", action: "対話型 TUI を起動する", notes: "--sandbox workspace-write --ask-for-approval on-request が低摩擦なローカル作業の Auto プリセット" },
  { surface: "CLI（シェル）", keysOrCommand: "codex exec", action: "非対話モードでタスクを実行する", notes: "短縮形は codex e。最終メッセージのみが標準出力に出る" },
  { surface: "CLI（シェル）", keysOrCommand: "codex review", action: "非対話でコードレビューを実行する", notes: "レビュー対象を 1 つ選んで実行する" },
  { surface: "CLI（シェル）", keysOrCommand: "codex login", action: "ChatGPT / API キー / アクセストークンで認証する", notes: "フラグなしではブラウザで ChatGPT の OAuth フローを開く" },
  { surface: "CLI（シェル）", keysOrCommand: "codex logout", action: "保存済みの資格情報を削除する", notes: "API キーと ChatGPT 認証の両方が対象" },
  { surface: "CLI（シェル）", keysOrCommand: "codex mcp", action: "MCP サーバーの登録を管理する", notes: "登録は ~/.codex/config.toml に保存される" },
  { surface: "CLI（シェル）", keysOrCommand: "codex cloud", action: "クラウドチャットを操作する", notes: "cloud exec でタスク投入、cloud list で最近のチャット一覧" },
  { surface: "CLI（シェル）", keysOrCommand: "codex apply", action: "クラウドチャットの最新 diff をローカルへ適用する", notes: "認証と、そのチャットへのアクセス権が必要" },
  { surface: "CLI（シェル）", keysOrCommand: "codex resume", action: "対話セッションを再開する", notes: "--last で直近のチャットを再開できる" },
  { surface: "CLI（シェル）", keysOrCommand: "codex doctor", action: "ローカルの診断レポートを生成する", notes: "サポートへ問い合わせる前の切り分けに使う" },
  { surface: "CLI（シェル）", keysOrCommand: "codex plugin", action: "プラグインのインストール・一覧・削除を行う", notes: "設定済みマーケットプレイスが対象" },
  { surface: "CLI（シェル）", keysOrCommand: "codex update", action: "CLI のアップデートを確認・適用する", notes: "自己アップデートに対応したリリースで利用できる" },
  { surface: "セッション（スラッシュコマンド）", keysOrCommand: "/init", action: "現在のディレクトリに AGENTS.md の雛形を生成する", notes: "リポジトリやサブディレクトリの永続的な指示を記録する" },
  { surface: "セッション（スラッシュコマンド）", keysOrCommand: "/model", action: "アクティブなモデル（と推論努力）を選ぶ", notes: "日常のコーディングには GPT-6.2 Sol が公式の例示" },
  { surface: "セッション（スラッシュコマンド）", keysOrCommand: "/permissions", action: "承認なしで実行できる範囲を設定する", notes: "Auto と Read Only の切り替えなど、セッション途中でも変更できる" },
  { surface: "セッション（スラッシュコマンド）", keysOrCommand: "/status", action: "現在のセッション設定を表示する", notes: "モデルやディレクトリなどの状態確認に使う" },
  { surface: "セッション（スラッシュコマンド）", keysOrCommand: "/review", action: "変更をレビューして問題を検出する", notes: "コミットやテスト実行の前の確認に使う" },
  { surface: "セッション（スラッシュコマンド）", keysOrCommand: "/skills", action: "スキルを閲覧して使う", notes: "$ でプロンプト中にスキルを言及することもできる" },
  { surface: "セッション（スラッシュコマンド）", keysOrCommand: "/mcp", action: "設定済み MCP ツールの一覧を表示する", notes: "verbose を付けるとサーバーの詳細も表示する" },
  { surface: "セッション（スラッシュコマンド）", keysOrCommand: "/plan", action: "プランモードへ切り替える", notes: "実装の前に実行計画を提案させる" },
  { surface: "セッション（スラッシュコマンド）", keysOrCommand: "/goal", action: "タスクゴールを設定・編集・一時停止・再開・表示・クリアする", notes: "大きなタスクの間、追い続ける目標を持たせる" },
  { surface: "セッション（スラッシュコマンド）", keysOrCommand: "/diff", action: "未追跡ファイルを含む Git diff を表示する", notes: "Codex の編集をコミット前に確認する" },
  { surface: "セッション（スラッシュコマンド）", keysOrCommand: "/compact", action: "表示中のチャットを要約してトークンを解放する", notes: "長い実行のあとに要点だけを残す" },
  { surface: "セッション（スラッシュコマンド）", keysOrCommand: "/subagents", action: "アクティブなサブエージェントスレッドへ切り替える", notes: "サブエージェントの作業を確認・継続する" },
  { surface: "セッション（スラッシュコマンド）", keysOrCommand: "/memories", action: "メモリの利用と生成を設定する", notes: "現在のチャットがメモリを使うか・入力になるかを制御する" },
  { surface: "セッション（スラッシュコマンド）", keysOrCommand: "/worktree", action: "ワークツリーで会話を継続する", notes: "Local と Worktree の移動は Handoff の流れで行う" },
];

export interface ConfigTemplate {
  id: string;
  title: string;
  filePath: string;
  description: string;
  code: string;
}

export const codexConfigTemplates: ConfigTemplate[] = [
  {
    id: "global-agents-md",
    title: "グローバル AGENTS.md（個人の既定値）",
    filePath: "~/.codex/AGENTS.md",
    description:
      "すべてのリポジトリに継承される個人の作業合意。公式「Custom instructions with AGENTS.md」ページの例に基づく。",
    code: `# ~/.codex/AGENTS.md
## Working agreements
- Always run \`npm test\` after modifying JavaScript files.
- Prefer \`pnpm\` when installing dependencies.
- Ask for confirmation before adding new production dependencies.`,
  },
  {
    id: "project-agents-md",
    title: "プロジェクト AGENTS.md（リポジトリの約束事）",
    filePath: "AGENTS.md（リポジトリルート）",
    description:
      "リポジトリの期待事項とコードレビューの観点を固定する。サービス固有のルールは、そのディレクトリの AGENTS.override.md に分ける。",
    code: `# AGENTS.md
## Repository expectations
- Run \`npm run lint\` before opening a pull request.
- Document public utilities in \`docs/\` when you change behavior.

## Code Review Rules
- Flag changes that filter treatment comparisons on post-exposure behavior.
  Safe path: build cohorts from assignment or exposure; report conversion as an outcome.`,
  },
  {
    id: "config-toml-basic",
    title: "config.toml（基本設定）",
    filePath: "~/.codex/config.toml",
    description:
      "既定モデル・承認ポリシー・サンドボックス・Web 検索モードの基本セット。公式「Config basics」「Sample Configuration」ページのキーに基づく。",
    code: `# ~/.codex/config.toml
model = "gpt-6.1-sol"
approval_policy = "on-request"
sandbox_mode = "workspace-write"
web_search = "cached"`,
  },
];

export interface CodexPlan {
  id: string;
  name: string;
  price: string;
  highlights: string[];
}

export const codexPlans: CodexPlan[] = [
  {
    id: "free",
    name: "Free",
    price: "$0/月",
    highlights: ["クイックなコーディングタスクで Codex の機能を試せる", "GPT-6 Luna（Standard 速度、デスクトップアプリ、ロールアウト状況による）"],
  },
  {
    id: "go",
    name: "Go",
    price: "$8/月",
    highlights: ["軽量なコーディングタスク向け", "GPT-6 Luna（Standard 速度、デスクトップアプリ、ロールアウト状況による）"],
  },
  {
    id: "plus",
    name: "Plus",
    price: "$20/月",
    highlights: [
      "Web・CLI・IDE 拡張機能・iOS で Codex を利用できる",
      "自動コードレビューや Slack 連携などのクラウド統合",
      "GPT-6.1 Sol と GPT-6 Luna",
      "ChatGPT クレジットで利用量を柔軟に拡張できる",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: "$100/月から",
    highlights: ["$100 / $200 / $500 のプランから利用量に応じて選ぶ", "Plus の全内容を含む", "Pro $500 では Ultrafast モードを利用できる"],
  },
  {
    id: "business",
    name: "Business",
    price: "$20/ユーザー/月（年払い）",
    highlights: [
      "月払いは $25/ユーザー/月。2 ユーザー以上が対象",
      "クラウドチャットを高速化する大きな仮想マシン",
      "SAML SSO や MFA を含む管理コントロールと専用ワークスペース",
      "既定ではビジネスデータを学習に使わない",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise & Edu",
    price: "要問い合わせ",
    highlights: [
      "Business の全内容に加え、優先リクエスト処理",
      "SCIM、EKM、RBAC などのエンタープライズ向けセキュリティと制御",
      "Compliance API による監査ログと利用状況の監視",
      "データ保持とデータ居住地のコントロール",
    ],
  },
  {
    id: "api-key",
    name: "API キー",
    price: "API 料金で従量課金",
    highlights: [
      "CLI・SDK・IDE 拡張機能で Codex を利用する",
      "GitHub コードレビューや Slack などのクラウド機能は使えない",
      "利用できるモデルはキーが属する API 組織に従う",
      "CI のような共有環境での自動化に向く",
    ],
  },
];

export const codexPlansNote =
  "ChatGPT Work と Codex は料金・クレジット・利用上限を共有します。各プランには利用量の allowance が含まれ、対象プランではクレジットや USD の従量課金で拡張できます。API キーのセッションは ChatGPT の allowance ではなく API 料金が適用されます（公式 Pricing ページの記載）。";

export interface FaqItem {
  id: string;
  category: "基本・環境" | "操作・カスタマイズ" | "セキュリティ・設定";
  question: string;
  answer: string;
}

export const codexFaqs: FaqItem[] = [
  {
    id: "what-is-codex",
    category: "基本・環境",
    question: "Codex とは何ですか？",
    answer:
      "OpenAI のコーディングエージェントです。CLI、IDE 拡張機能、ChatGPT デスクトップアプリ、クラウド（Web / モバイル）から、コードの調査・編集・コマンド実行・レビューを任せられます。ChatGPT の各プランに含まれています。",
  },
  {
    id: "pricing-included",
    category: "基本・環境",
    question: "料金はどうなっていますか？",
    answer:
      "Codex は ChatGPT の Free、Go、Plus、Pro、Business、Edu、Enterprise の各プランに含まれ、ChatGPT Work と料金・クレジット・利用上限を共有します。API キーで使う場合は、プランの allowance ではなく API 料金による従量課金です。プランごとの内容は公式 Pricing ページが正本です。",
  },
  {
    id: "sign-in-methods",
    category: "基本・環境",
    question: "サインイン方法には何がありますか？",
    answer:
      "ChatGPT でサインインする方法（サブスクリプション利用）と、API キーでサインインする方法（従量課金利用）の 2 通りです。デスクトップアプリ、CLI、IDE 拡張機能はローカル作業で両方に対応し、Codex Cloud は ChatGPT サインインが必須です。",
  },
  {
    id: "api-key-cloud",
    category: "基本・環境",
    question: "API キーだけでもクラウド機能は使えますか？",
    answer:
      "使えません。API キーでは CLI・SDK・IDE 拡張機能で Codex を利用できますが、GitHub コードレビューや Slack などのクラウド機能は対象外です。クラウド機能には ChatGPT サインインが必要です。",
  },
  {
    id: "network-default",
    category: "セキュリティ・設定",
    question: "既定でネットワークへアクセスしますか？",
    answer:
      "ローカル実行では、既定でネットワークアクセスは無効です。OS レベルのサンドボックスで書き込みは通常ワークスペース内に制限され、ネットワークやワークスペース外の操作には承認ポリシーによる確認が入ります。Web 検索は既定でキャッシュモード（OpenAI が維持する検索インデックスからの結果）です。",
  },
  {
    id: "agents-md-location",
    category: "操作・カスタマイズ",
    question: "AGENTS.md はどこに置きますか？",
    answer:
      "個人の既定値は Codex ホーム（既定は ~/.codex）の AGENTS.md に、プロジェクトのルールはリポジトリ内の AGENTS.md に置きます。Codex は起動時に、グローバル→プロジェクトルート→現在のディレクトリの順に読み込み、近い階層の指示が優先されます。一時的な上書きには AGENTS.override.md を使います。",
  },
  {
    id: "config-location",
    category: "操作・カスタマイズ",
    question: "設定ファイルはどこにありますか？",
    answer:
      "ユーザー設定は ~/.codex/config.toml です。プロジェクト用には .codex/config.toml を置けますが、そのプロジェクトを信頼した場合にのみ読み込まれます。CLI と IDE 拡張機能は同じ設定を共有します。",
  },
  {
    id: "skills-vs-plugins",
    category: "操作・カスタマイズ",
    question: "Skills とプラグインは何が違いますか？",
    answer:
      "スキルは再利用可能なワークフローそのもの（SKILL.md を中心としたパッケージ）で、プラグインはスキルやコネクターを他の人がインストールできる形に配布する仕組みです。まずスキルとして作り、配布したくなったらプラグイン化するのが公式の進め方です。",
  },
  {
    id: "gpt-5-5-retirement",
    category: "基本・環境",
    question: "GPT-5.5 は Codex で使えますか？",
    answer:
      "公式 Models ページによると、GPT-5.5 は 2026年10月14日（PDT 正午）に、ChatGPT サインインの Codex から引退しました。OpenAI API と、API キーで認証した Codex セッションは影響を受けません。現在の推奨は GPT-6.2 Astra / GPT-6.2 Sol などです。",
  },
  {
    id: "business-data-training",
    category: "セキュリティ・設定",
    question: "Business プランではデータが学習に使われますか？",
    answer:
      "公式 Pricing ページでは、Business は「既定ではビジネスデータを学習に使わない」と案内されています。また ChatGPT サインイン時は、ワークスペースの保持・居住地設定が Codex の利用にも適用されます。",
  },
];

export interface OfficialDocLink {
  label: string;
  href: string;
  description: string;
}

export const officialDocLinks: OfficialDocLink[] = [
  { label: "Codex Cloud", href: CODEX_CLOUD_URL, description: "クラウドでコーディングタスクを実行し、Web・モバイル・デスクトップからレビューする" },
  { label: "Codex CLI", href: CODEX_CLI_URL, description: "ターミナルからコードを調査・編集・実行し、自動化する" },
  { label: "Codex IDE extension", href: CODEX_IDE_URL, description: "エディタ内の文脈のまま Codex と作業する" },
  { label: "ChatGPT desktop app", href: CODEX_APP_URL, description: "デスクトップアプリのクイックスタートと Codex の始め方" },
  { label: "Models", href: CODEX_MODELS_URL, description: "推奨モデル、モデル ID、コンテキスト、推論努力と Max / Ultra の考え方" },
  { label: "Pricing", href: CODEX_PRICING_URL, description: "ChatGPT プランへの同梱内容、クレジット、API キー利用の扱い" },
  { label: "Features", href: CODEX_FEATURES_URL, description: "ワークフロー・ケイパビリティ・リファレンスへの入口" },
  { label: "Custom instructions with AGENTS.md", href: CODEX_AGENTS_MD_URL, description: "AGENTS.md の発見順序、階層化、上書き、Code Review Rules" },
  { label: "Subagents", href: CODEX_SUBAGENTS_URL, description: "サブエージェントの使い方とカスタムエージェントの定義" },
  { label: "Rules", href: CODEX_RULES_URL, description: "サンドボックス外で実行できるコマンドの制御" },
  { label: "Config basics", href: CODEX_CONFIG_BASIC_URL, description: "config.toml の場所、優先順位、よく変更するオプション" },
  { label: "Configuration Reference", href: CODEX_CONFIG_REFERENCE_URL, description: "設定キー全体のリファレンス" },
  { label: "Sample Configuration", href: CODEX_CONFIG_SAMPLE_URL, description: "コピーして調整できる config.toml の完全な例" },
  { label: "Build skills", href: CODEX_BUILD_SKILLS_URL, description: "SKILL.md の構造、段階的開示、明示・暗黙の呼び出し" },
  { label: "Skills & Plugins", href: CODEX_SKILLS_PLUGINS_URL, description: "スキルとプラグインの関係と配布の考え方" },
  { label: "Model Context Protocol", href: CODEX_MCP_URL, description: "ChatGPT と Codex を外部のツールや情報へ接続する" },
  { label: "Developer commands", href: CODEX_DEV_COMMANDS_URL, description: "CLI コマンド・フラグ・スラッシュコマンドの完全なリファレンス" },
  { label: "Codex SDK", href: CODEX_SDK_URL, description: "TypeScript ライブラリと app server によるプログラム制御" },
  { label: "Agent approvals & security", href: CODEX_SECURITY_URL, description: "サンドボックス、承認、ネットワーク制御の安全な運用" },
  { label: "Authentication", href: CODEX_AUTH_URL, description: "ChatGPT サインインと API キーの違い、適用されるポリシー" },
  { label: "Cloud environments", href: CODEX_CLOUD_ENV_URL, description: "クラウド環境の作成・公開・ネットワークとシークレット" },
  { label: "Worktrees", href: CODEX_WORKTREES_URL, description: "Git ワークツリーでチャットを並行実行する" },
  { label: "Local environments", href: CODEX_LOCAL_ENV_URL, description: "ローカル環境での作業の前提と設定" },
  { label: "Code review", href: CODEX_CODE_REVIEW_URL, description: "PR の理解、指摘の調査、自動クラウドレビュー" },
  { label: "Non-interactive mode", href: CODEX_NONINTERACTIVE_URL, description: "codex exec の使い方、権限、機械可読な出力" },
  { label: "Hooks", href: CODEX_HOOKS_URL, description: "ライフサイクルの各時点でスクリプトや MCP ツールを実行する" },
  { label: "Scheduled tasks", href: CODEX_AUTOMATIONS_URL, description: "定期実行タスクの作成と管理（旧 Automations）" },
  { label: "Configuration", href: CODEX_CONFIGURATION_URL, description: "設定全般への入口" },
  { label: "Customization", href: CODEX_CUSTOMIZATION_URL, description: "カスタマイズ機能の全体像" },
  { label: "Memories", href: CODEX_MEMORIES_URL, description: "ローカルメモリの仕組みと制御方法" },
  { label: "Working with agents", href: CODEX_WORKING_AGENTS_URL, description: "エージェントとの作業の進め方" },
  { label: "Codex GitHub Action", href: CODEX_GITHUB_ACTION_URL, description: "CI ワークフローから Codex を実行する" },
  { label: "Review GitHub pull requests with Codex", href: CODEX_GH_REVIEW_URL, description: "GitHub PR レビュー連携の詳細" },
  { label: "Glossary", href: CODEX_GLOSSARY_URL, description: "Codex 関連用語の定義" },
  { label: "Feature Maturity", href: CODEX_FEATURE_MATURITY_URL, description: "機能の成熟度の区分" },
  { label: "ChatGPT & Codex changelog", href: CODEX_CHANGELOG_URL, description: "ChatGPT と Codex の変更履歴" },
];
