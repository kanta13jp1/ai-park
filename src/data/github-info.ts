// GitHub情報局のコンテンツデータ
// 出どころ: GitHub 公式ページ（いずれも 2026-12-08 に GET で最終遷移先 URL・
// HTTP 200・ページタイトルを実測確認済み。tests/github-info.test.mjs が
// デフォルト fetch で最終 URL 一致を実測）。
// - GitHub Docs: 「GitHub Docs」https://docs.github.com/en
// - 料金: 「GitHub plans and pricing」https://github.com/pricing
//   （Free は $0 で「無制限のパブリック／プライベート リポジトリ、Dependabot、
//   月 2,000 分の CI/CD」を含む、Team は $4 / ユーザー / 月で
//   「リポジトリ ルール、複数レビュアー、Codespaces へのアクセス」を含む、
//   Enterprise は $21 / ユーザー / 月、と同ページに表記）
// - Copilot: 「GitHub Copilot」https://github.com/features/copilot
//   （個人向けプラン $10 / 月の表記あり）
// ※ リダイレクトが実測された旧 URL・到達できない URL は使っていません:
//   docs.github.com の Dependabot / コード スキャン / シークレット スキャンの
//   旧トップパス → /code-security/concepts/ 配下の現行パスへ転送されるため現行パスを採用、
//   プルリクエスト レビューの旧パス → /pull-requests/reference/pull-request-reviews を採用、
//   Copilot の旧 what-is パス → /copilot/get-started/about-github-copilot を採用、
//   Actions の旧 understanding パス → /actions/get-started/understand-github-actions を採用、
//   脆弱性対応は /code-security/how-tos/ 配下の現行パスを採用、
//   旧ブログ ドメイン → blog.github.com へ転送されるため blog.github.com を採用、
//   旧 Education ドメイン → github.com/education、旧 Desktop ドメイン → github.com/apps/desktop、
//   Sponsors の旧パス → github.com/open-source/sponsors へ転送されるため最終 URL を採用、
//   旧 Skills ドメインは GitHub Learn への転送スタブのため https://learn.github.com/ を採用、
//   github.com/features/issues と /features/discussions は /platform へ収束するため不採用、
//   Marketplace のトップページは素の GET で HTTP 400 になるため不採用
//   （Marketplace の仕組みは GitHub Apps ドキュメント側で案内）、
//   Skills の旧ドキュメント パスと旧 dependency-graph パスは 404 のため不採用。
// ※ 対象は GitHub（GitHub.com / GitHub Docs / GitHub CLI / Copilot / Actions /
//   Codespaces / セキュリティ機能）に限定しています。
// ※ 架空の社内制度・数値・事例は記載せず、公式仕様に基づく解説と汎用的な実務手順のみを掲載しています。
// ※ プラン・料金・提供条件は確認日時点の公式表記であり、最新は各公式ページで確認してください。

export type EntryPointId = "docs" | "copilot" | "actions" | "codespaces" | "cli";

export interface GitHubEntryPoint {
  id: EntryPointId;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  highlights: string[];
  recommendedFor: string;
  docUrl: string;
}

export interface GitHubPlan {
  id: string;
  name: string;
  price: string;
  positioning: string;
  note: string;
  docUrl: string;
}

export interface GitHubProgram {
  id: string;
  name: string;
  price: string;
  audience: string;
  highlights: string[];
  docUrl: string;
}

export interface VisibilityRow {
  surface: string;
  entryPoint: string;
  scope: string;
  bestUseCase: string;
}

export type FeatureCategory =
  | "すべて"
  | "導入・開発環境"
  | "フレームワーク・機能連携"
  | "配布・審査・運用"
  | "設計・プライバシー・セキュリティ";

export interface GitHubFeature {
  id: string;
  category: Exclude<FeatureCategory, "すべて">;
  name: string;
  shortcutOrSyntax?: string;
  summary: string;
  details: string[];
  practicalTip: string;
  docUrl: string;
}

export type ExampleCategory =
  | "すべて"
  | "リポジトリ・公開"
  | "レビュー・共同開発"
  | "自動化・運用"
  | "セキュリティ・管理";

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

export interface ProcedureItem {
  surface: string;
  keysOrCommand: string;
  action: string;
  notes: string;
}

export interface ChecklistTemplate {
  id: string;
  title: string;
  filePath: string;
  description: string;
  code: string;
}

export interface FaqItem {
  id: string;
  category: "基本・登録" | "開発・共同開発" | "セキュリティ・管理";
  question: string;
  answer: string;
}

export const officialDocLinks = [
  { label: "GitHub Docs", href: "https://docs.github.com/en" },
  { label: "GitHub トップ", href: "https://github.com/" },
  { label: "プランと料金", href: "https://github.com/pricing" },
  { label: "GitHub Copilot ドキュメント", href: "https://docs.github.com/en/copilot" },
  { label: "GitHub Actions", href: "https://github.com/features/actions" },
  { label: "GitHub CLI", href: "https://cli.github.com/" },
  { label: "GitHub CLI マニュアル", href: "https://cli.github.com/manual/" },
  { label: "GitHub Learn", href: "https://learn.github.com/" },
  { label: "GitHub Blog", href: "https://blog.github.com/" },
  { label: "GitHub Changelog", href: "https://blog.github.com/changelog/" },
  { label: "GitHub Community", href: "https://github.com/orgs/community/discussions" },
  { label: "GitHub Status", href: "https://www.githubstatus.com/" },
  { label: "GitHub Sponsors", href: "https://github.com/open-source/sponsors" },
  { label: "GitHub Education", href: "https://github.com/education" },
  { label: "GitHub Desktop", href: "https://github.com/apps/desktop" },
  { label: "GitHub Mobile", href: "https://github.com/mobile" },
  { label: "GraphQL API リファレンス", href: "https://docs.github.com/en/graphql" },
  { label: "GitHub Security", href: "https://github.com/security" },
];

export const githubEntryPoints: GitHubEntryPoint[] = [
  {
    id: "docs",
    name: "GitHub Docs",
    badge: "公式ドキュメント",
    tagline: "GitHub の使い方を体系的に学べる公式ドキュメント",
    description:
      "GitHub Docs は、GitHub の機能ごとに公式ドキュメントをまとめた入口です。入門ガイド、リポジトリやプルリクエストの使い方、GitHub Actions や Copilot の設定、REST / GraphQL API のリファレンスまで、目的別にたどれる構成になっています。",
    highlights: [
      "機能ごとのガイドとリファレンスが 1 か所にまとまっている",
      "プラン（Free / Team / Enterprise）で異なる手順も切り替えて表示できる",
      "API リファレンスや Webhook の仕様もここが正本になる",
    ],
    recommendedFor: "GitHub の仕様確認すべての起点",
    docUrl: "https://docs.github.com/en",
  },
  {
    id: "copilot",
    name: "GitHub Copilot",
    badge: "AI コーディング支援",
    tagline: "コード補完からエージェント作業までを支援する AI",
    description:
      "GitHub Copilot は、エディタでのコード補完やチャット、エージェントによる作業支援を提供する GitHub の AI サービスです。個人向けと組織向けのプランがあり、対応エディタや利用できる機能は公式ページとドキュメントで案内されています。",
    highlights: [
      "個人向けプランは $10 / 月の表記が公式 Copilot ページにある",
      "エディタ連携・チャット・エージェント モードなどが案内されている",
      "組織向けにはポリシー管理や利用状況の確認手段が用意されている",
    ],
    recommendedFor: "AI 支援による開発効率化の検討・導入",
    docUrl: "https://github.com/features/copilot",
  },
  {
    id: "actions",
    name: "GitHub Actions",
    badge: "CI/CD・自動化",
    tagline: "ビルド・テスト・デプロイを自動化する仕組み",
    description:
      "GitHub Actions は、リポジトリ内のワークフロー定義に基づいてビルド、テスト、デプロイなどの処理を自動実行する CI/CD の仕組みです。プッシュやプルリクエストなどのイベントをきっかけにジョブを動かせます。",
    highlights: [
      "ワークフローを YAML で定義し、リポジトリで管理できる",
      "Marketplace のアクションや再利用可能なワークフローを組み合わせられる",
      "ホスト型ランナーとセルフホスト型ランナーを選べる",
    ],
    recommendedFor: "CI/CD の構築、定型作業の自動化",
    docUrl: "https://docs.github.com/en/actions",
  },
  {
    id: "codespaces",
    name: "GitHub Codespaces",
    badge: "クラウド開発環境",
    tagline: "ブラウザやエディタから使えるクラウド上の開発環境",
    description:
      "GitHub Codespaces は、リポジトリごとにクラウド上の開発環境を起動できるサービスです。開発コンテナの定義で環境をそろえられるため、手元のマシンに依存しない開発ができます。",
    highlights: [
      "リポジトリから直接、構成済みの開発環境を起動できる",
      "devcontainer の定義でチームの環境を統一できる",
      "ブラウザ版 VS Code や手元のエディタから接続できる",
    ],
    recommendedFor: "環境構築の標準化、オンボーディングの効率化",
    docUrl: "https://github.com/features/codespaces",
  },
  {
    id: "cli",
    name: "GitHub CLI",
    badge: "コマンドライン",
    tagline: "ターミナルから GitHub を操作する公式 CLI",
    description:
      "GitHub CLI（gh コマンド）は、プルリクエストや Issue、リリースなどの GitHub の操作をターミナルから行うための公式コマンドラインツールです。スクリプトや自動化と組み合わせやすく、手順の再現性も高められます。",
    highlights: [
      "プルリクエストの作成・確認・マージをコマンドで実行できる",
      "Issue やリリースの操作もコマンド化できる",
      "公式マニュアルに全コマンドのリファレンスがある",
    ],
    recommendedFor: "コマンドライン中心の開発フロー、操作の自動化",
    docUrl: "https://cli.github.com/",
  },
];

export const githubPlans: GitHubPlan[] = [
  {
    id: "free",
    name: "GitHub Free",
    price: "$0",
    positioning: "個人・組織の基本プラン",
    note: "無制限のパブリック／プライベート リポジトリ、Dependabot、月 2,000 分の CI/CD を含む（料金ページ表記）",
    docUrl: "https://github.com/pricing",
  },
  {
    id: "team",
    name: "GitHub Team",
    price: "$4 / ユーザー / 月",
    positioning: "高度なコラボレーション向け",
    note: "Free の内容に加え、リポジトリ ルール、複数レビュアー、Codespaces へのアクセスを含む（料金ページ表記）",
    docUrl: "https://github.com/pricing",
  },
  {
    id: "enterprise",
    name: "GitHub Enterprise",
    price: "$21 / ユーザー / 月",
    positioning: "大規模組織向け（Cloud / Server）",
    note: "高度なセキュリティ・管理機能を持つ上位プラン。クラウド版とセルフホスト版の提供形態がある（料金ページ・Enterprise ページ表記）",
    docUrl: "https://github.com/enterprise",
  },
  {
    id: "copilot-addon",
    name: "GitHub Copilot（追加プラン）",
    price: "$10 / 月（個人向け）",
    positioning: "AI コーディング支援の追加契約",
    note: "個人向けプランは $10 / 月と公式 Copilot ページに表記。組織向けプランも用意されている",
    docUrl: "https://github.com/features/copilot",
  },
  {
    id: "advanced-security",
    name: "GitHub Advanced Security（追加プラン）",
    price: "Enterprise 向けアドオン",
    positioning: "高度なセキュリティ機能の追加契約",
    note: "コード スキャンやシークレット スキャンなど、組み込みの高度なセキュリティ機能を追加するオプション（公式セキュリティページ）",
    docUrl: "https://github.com/security/advanced-security",
  },
];

export const githubPrograms: GitHubProgram[] = [
  {
    id: "sponsors",
    name: "GitHub Sponsors",
    price: "支援額は任意",
    audience: "OSS 開発者・組織と支援者",
    highlights: [
      "オープンソースの開発者や組織へ金銭的に支援する仕組み（公式ドキュメント）",
      "支援する側は月額や一回払いの支援額を設定できる",
      "受け取る側は Sponsors プロフィールを公開して支援を募れる",
    ],
    docUrl: "https://docs.github.com/en/sponsors",
  },
  {
    id: "education",
    name: "GitHub Education",
    price: "学生・教員向け特典あり",
    audience: "学生・教員・学校",
    highlights: [
      "学生・教員・学校向けの特典と学習リソースを提供するプログラム（公式ページ）",
      "学習用のリポジトリや教材への入口が用意されている",
      "対象条件や申請方法は公式ページで案内されている",
    ],
    docUrl: "https://github.com/education",
  },
  {
    id: "billing",
    name: "GitHub の課金（Billing）",
    price: "プラン・利用量に応じて課金",
    audience: "有料プラン・利用量課金の利用者",
    highlights: [
      "支払い方法や請求の管理方法が公式ドキュメントにまとまっている",
      "Actions の実行分数や Packages の容量など、利用量に応じた課金の考え方が案内されている",
      "組織単位での課金管理や予算の設定も扱う",
    ],
    docUrl: "https://docs.github.com/en/billing",
  },
];

export const visibilityComparison: VisibilityRow[] = [
  {
    surface: "パブリック リポジトリ",
    entryPoint: "GitHub 全体",
    scope: "インターネット上の誰でも閲覧可能",
    bestUseCase: "オープンソース公開・ポートフォリオ",
  },
  {
    surface: "プライベート リポジトリ",
    entryPoint: "招待したコラボレーターのみ",
    scope: "権限を付与したユーザーだけがアクセス可能",
    bestUseCase: "社内開発・個人の非公開プロジェクト",
  },
  {
    surface: "インターナル リポジトリ",
    entryPoint: "GitHub Enterprise",
    scope: "Enterprise 内の全メンバーが閲覧可能",
    bestUseCase: "組織内での横断的な共有・インナーソース",
  },
  {
    surface: "フォーク",
    entryPoint: "元のリポジトリからコピー",
    scope: "自分のアカウント配下のコピーとして公開範囲が決まる",
    bestUseCase: "オープンソースへの貢献の起点",
  },
  {
    surface: "テンプレート リポジトリ",
    entryPoint: "雛形として設定したリポジトリ",
    scope: "履歴を引き継がずに新規リポジトリを作成できる",
    bestUseCase: "プロジェクト雛形の配布・標準化",
  },
];

export const githubFeatures: GitHubFeature[] = [
  {
    id: "get-started",
    category: "導入・開発環境",
    name: "GitHub 入門（Get started）",
    summary:
      "GitHub の利用開始を案内する公式ドキュメントの入口です。アカウントの作成から、リポジトリ、ブランチ、プルリクエストといった基本概念と一連の流れを順に学べます。",
    details: [
      "アカウント作成とプロフィールの基本設定から始められる",
      "リポジトリやブランチなど中核概念の解説が揃う",
      "学習の進め方を示すスタート ジャーニーが用意されている",
    ],
    practicalTip:
      "初めて使うときは入門ガイドの流れで小さなリポジトリを 1 つ作り、ブランチからプルリクエストまでを通すと全体像がつかめます。",
    docUrl: "https://docs.github.com/en/get-started",
  },
  {
    id: "about-repositories",
    category: "導入・開発環境",
    name: "リポジトリの基本",
    summary:
      "リポジトリの概念と役割を解説する公式ドキュメントです。コードやファイルの保管場所としてのリポジトリの考え方、公開範囲の種類、基本操作の入口がまとまっています。",
    details: [
      "リポジトリに何を置き、どう構成するかの考え方を解説",
      "パブリック／プライベートなど公開範囲の違いを案内",
      "作成・複製・フォークなど基本操作への入口がある",
    ],
    practicalTip:
      "公開範囲は後から変更できますが、履歴やアクセス権への影響があるため、作成時点で用途に合った範囲を選ぶのが基本です。",
    docUrl: "https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories",
  },
  {
    id: "about-git",
    category: "導入・開発環境",
    name: "Git の基礎",
    summary:
      "バージョン管理システム Git の基礎を解説する公式ドキュメントです。Git と GitHub の違い、分散バージョン管理の考え方、基本用語が整理されています。",
    details: [
      "Git が分散バージョン管理であることの意味を解説",
      "コミットやブランチなど基本概念の入口になる",
      "GitHub 上の操作とローカルの Git 操作の関係も案内される",
    ],
    practicalTip:
      "GitHub の画面操作で迷ったら、背後で起きている Git の操作（コミット・プッシュ・フェッチ）に置き換えて考えると理解しやすくなります。",
    docUrl: "https://docs.github.com/en/get-started/using-git/about-git",
  },
  {
    id: "github-cli",
    category: "導入・開発環境",
    name: "GitHub CLI",
    shortcutOrSyntax: "gh pr create / gh issue list",
    summary:
      "GitHub CLI の概要を解説する公式ドキュメントです。ターミナルからプルリクエストや Issue を扱う考え方と、認証や基本コマンドの入口がまとまっています。",
    details: [
      "ブラウザに切り替えずターミナルで完結する操作を案内",
      "プルリクエスト・Issue・リリースなどのコマンド群がある",
      "スクリプトからの利用や出力形式の指定も扱う",
    ],
    practicalTip:
      "繰り返し行う確認作業は gh コマンドに寄せると、手順をそのままスクリプトやドキュメントとして残せます。",
    docUrl: "https://docs.github.com/en/github-cli/github-cli/about-github-cli",
  },
  {
    id: "codespaces",
    category: "導入・開発環境",
    name: "GitHub Codespaces",
    summary:
      "GitHub Codespaces の公式ドキュメントです。クラウド開発環境の起動方法、開発コンテナによる環境定義、カスタマイズや料金の考え方が解説されています。",
    details: [
      "リポジトリごとに独立した開発環境を起動できる",
      "devcontainer.json で環境の構成を定義できる",
      "停止や削除など環境のライフサイクル管理も案内される",
    ],
    practicalTip:
      "環境構築手順が属人化しているチームほど、devcontainer 定義をリポジトリに入れて Codespaces で開ける状態にすると効果が出ます。",
    docUrl: "https://docs.github.com/en/codespaces",
  },
  {
    id: "github-learn",
    category: "導入・開発環境",
    name: "GitHub Learn（Skills）",
    summary:
      "対話型の学習コースを提供する GitHub Learn の入口です。実際のリポジトリ操作を通じて GitHub の機能を学ぶコースが用意されています。",
    details: [
      "リポジトリでの実操作を伴うコース形式で学べる",
      "入門から GitHub Actions やセキュリティまでテーマ別に選べる",
      "進め方は各コースの案内に沿って自動でガイドされる",
    ],
    practicalTip:
      "新メンバーのオンボーディングでは、Learn の入門コースを一通り終えてから実リポジトリに入ると、基本操作の質問が減ります。",
    docUrl: "https://learn.github.com/",
  },
  {
    id: "issues",
    category: "フレームワーク・機能連携",
    name: "GitHub Issues",
    summary:
      "タスクやバグ、相談ごとを記録・追跡する GitHub Issues の公式ドキュメントです。Issue の作成、ラベルや担当者の管理、テンプレートの用意などが解説されています。",
    details: [
      "作業の依頼や不具合報告を 1 件ずつ追跡できる",
      "ラベル・マイルストーン・担当者で整理できる",
      "フォームやテンプレートで報告内容のばらつきを抑えられる",
    ],
    practicalTip:
      "Issue テンプレートで「再現手順」「期待する結果」を必須化しておくと、後のやり取りの往復が大きく減ります。",
    docUrl: "https://docs.github.com/en/issues",
  },
  {
    id: "pull-requests",
    category: "フレームワーク・機能連携",
    name: "Pull Requests",
    summary:
      "変更を提案し、レビューを経て取り込むプルリクエストの公式ドキュメントです。作成方法、レビューの進め方、マージの種類などが体系的に解説されています。",
    details: [
      "ブランチの変更を対象ブランチへ取り込む提案の仕組みを解説",
      "レビューやチェックの通過をマージ条件にできる",
      "マージ方法（マージ／スカッシュ／リベース）の違いも案内される",
    ],
    practicalTip:
      "プルリクエストは小さく保ち、目的と確認方法を説明文に書くことが、レビュー速度と品質の両方に効きます。",
    docUrl: "https://docs.github.com/en/pull-requests",
  },
  {
    id: "pr-reviews",
    category: "フレームワーク・機能連携",
    name: "プルリクエスト レビュー",
    summary:
      "プルリクエスト レビューの種類と進め方をまとめた公式リファレンスです。コメント、変更リクエスト、承認といったレビュー アクションの意味と扱いが整理されています。",
    details: [
      "コメント／承認／変更リクエストの違いを解説",
      "行単位のコメントや提案（サジェスト）の使い方を案内",
      "レビューの再リクエストや解決の進め方も扱う",
    ],
    practicalTip:
      "指摘は「なぜ問題か」と「どう直すか」をセットで書き、提案機能で修正案を示すと、往復が短くなります。",
    docUrl: "https://docs.github.com/en/pull-requests/reference/pull-request-reviews",
  },
  {
    id: "projects",
    category: "フレームワーク・機能連携",
    name: "GitHub Projects",
    summary:
      "Issue やプルリクエストを表やボードで計画・追跡する GitHub Projects の公式ドキュメントです。フィールドのカスタマイズやビュー、進捗の可視化が解説されています。",
    details: [
      "Issue とプルリクエストを 1 つの計画表に集約できる",
      "カスタム フィールドや複数のビューで見方を切り替えられる",
      "自動化（アイテム追加時のステータス設定など）も扱う",
    ],
    practicalTip:
      "Projects は「今週やること」の見える化に絞って運用し、詳細な議論は Issue 側に残すと、ボードが陳腐化しにくくなります。",
    docUrl: "https://docs.github.com/en/issues/planning-and-tracking-with-projects",
  },
  {
    id: "discussions",
    category: "フレームワーク・機能連携",
    name: "GitHub Discussions",
    summary:
      "リポジトリやコミュニティでの意見交換を行う GitHub Discussions の公式ドキュメントです。質問やアナウンス、自由な議論を Issue とは分けて扱う方法が解説されています。",
    details: [
      "質問・相談・アイデアなどカテゴリ別に話題を分けられる",
      "回答としてマークする仕組みで解決済みの質問が残る",
      "Issue にすべき作業と、議論にすべき話題を分離できる",
    ],
    practicalTip:
      "「作業化するか未定の相談」は Discussions、「やることが決まった作業」は Issues と線を引くと、両方が見やすくなります。",
    docUrl: "https://docs.github.com/en/discussions",
  },
  {
    id: "wikis",
    category: "フレームワーク・機能連携",
    name: "Wiki",
    summary:
      "リポジトリに付属する Wiki の公式ドキュメントです。コードと一緒に管理するドキュメント置き場としての Wiki の使い方と、編集権限の考え方が解説されています。",
    details: [
      "リポジトリごとにドキュメント ページ群を持てる",
      "Markdown でページを作成・編集できる",
      "サイドバーやフッターでページ間を案内できる",
    ],
    practicalTip:
      "手順書のように更新頻度が低い情報は Wiki、コードと同時に変わる情報はリポジトリ内のドキュメントと置き場所を分けます。",
    docUrl: "https://docs.github.com/en/communities/documenting-your-project-with-wikis/about-wikis",
  },
  {
    id: "actions-basics",
    category: "配布・審査・運用",
    name: "GitHub Actions の基本",
    shortcutOrSyntax: ".github/workflows/*.yml",
    summary:
      "GitHub Actions の考え方を解説する公式ドキュメントです。ワークフロー、イベント、ジョブ、ランナーといった構成要素と、自動化が動く仕組みが整理されています。",
    details: [
      "イベントをきっかけにジョブがランナー上で動くモデルを解説",
      "ワークフロー ファイルの置き場所と基本構造を案内",
      "アクションの再利用や成果物の受け渡しも扱う",
    ],
    practicalTip:
      "最初は「プッシュ時にテストを回す」だけの小さなワークフローから始め、成功体験を積んでから範囲を広げると定着します。",
    docUrl: "https://docs.github.com/en/actions/get-started/understand-github-actions",
  },
  {
    id: "pages",
    category: "配布・審査・運用",
    name: "GitHub Pages",
    summary:
      "リポジトリから Web サイトを公開する GitHub Pages の公式ドキュメントです。公開元の指定、独自ドメインの設定、GitHub Actions によるビルドとデプロイが解説されています。",
    details: [
      "ブランチやフォルダ、Actions を公開元に選べる",
      "静的サイト ジェネレータと組み合わせた公開も案内される",
      "独自ドメインや HTTPS の設定も扱う",
    ],
    practicalTip:
      "公開範囲はリポジトリの公開範囲に連動します。見せてよい情報だけを Pages 用リポジトリに分けることが安全です。",
    docUrl: "https://docs.github.com/en/pages",
  },
  {
    id: "packages",
    category: "配布・審査・運用",
    name: "GitHub Packages",
    summary:
      "パッケージの公開と配布を行う GitHub Packages の公式ドキュメントです。npm やコンテナ イメージなど、対応するパッケージ形式ごとの公開・取得方法が解説されています。",
    details: [
      "リポジトリと権限を共有する形でパッケージを管理できる",
      "コンテナ レジストリなど複数の形式に対応する",
      "公開範囲とアクセス権の設定も案内される",
    ],
    practicalTip:
      "社内ライブラリは Packages に集約し、バージョンと変更履歴をリリースとひも付けて管理すると追跡しやすくなります。",
    docUrl: "https://docs.github.com/en/packages",
  },
  {
    id: "releases",
    category: "配布・審査・運用",
    name: "リリース",
    summary:
      "ソフトウェアの配布単位を作るリリース機能の公式ドキュメントです。タグとリリースノート、バイナリなどの資産の添付、プレリリースの扱いが解説されています。",
    details: [
      "Git タグを基点に配布単位を作成できる",
      "リリースノートと配布ファイルを 1 か所にまとめられる",
      "プレリリースやドラフトの状態管理も扱う",
    ],
    practicalTip:
      "リリースノートは「変更点・移行方法・既知の問題」の 3 点を定型にすると、利用側の確認コストが下がります。",
    docUrl: "https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases",
  },
  {
    id: "copilot-about",
    category: "配布・審査・運用",
    name: "GitHub Copilot の概要",
    summary:
      "GitHub Copilot の概要を解説する公式ドキュメントです。利用できる機能、対応するエディタやプランごとの違い、使い始めの手順がまとまっています。",
    details: [
      "補完・チャット・エージェントなど機能の全体像を案内",
      "個人向けと組織向けで管理方法が異なる点を解説",
      "データの扱いや設定項目への入口もある",
    ],
    practicalTip:
      "導入時は、対象リポジトリで扱う情報の範囲と組織ポリシーを先に確認し、許可する機能を決めてから使い始めます。",
    docUrl: "https://docs.github.com/en/copilot/get-started/about-github-copilot",
  },
  {
    id: "rest-api",
    category: "配布・審査・運用",
    name: "REST API",
    summary:
      "GitHub REST API の公式リファレンスです。リポジトリ、Issue、プルリクエストなどのリソースを API で操作するためのエンドポイントと認証方法が整理されています。",
    details: [
      "リソースごとのエンドポイントとパラメータを網羅する",
      "認証やレート制限の考え方も案内される",
      "自動化や外部ツール連携の土台になる",
    ],
    practicalTip:
      "定期実行の自動化ではレート制限を意識し、条件付きリクエストやページネーションを前提に設計します。",
    docUrl: "https://docs.github.com/en/rest",
  },
  {
    id: "dependabot-alerts",
    category: "設計・プライバシー・セキュリティ",
    name: "Dependabot アラート",
    summary:
      "依存関係の脆弱性を知らせる Dependabot アラートの公式ドキュメントです。アラートの見方、影響範囲の確認、修正の進め方が解説されています。",
    details: [
      "依存パッケージの脆弱性が検出されると通知される",
      "深刻度や影響範囲を確認して優先度を付けられる",
      "修正プルリクエストの自動作成と組み合わせられる",
    ],
    practicalTip:
      "アラートは深刻度順に棚卸しし、対応期限の目安をチームで決めておくと、通知が溜まって形骸化するのを防げます。",
    docUrl: "https://docs.github.com/en/code-security/concepts/supply-chain-security/dependabot-alerts",
  },
  {
    id: "code-scanning",
    category: "設計・プライバシー・セキュリティ",
    name: "コード スキャン",
    summary:
      "コード内のセキュリティ問題を検出するコード スキャンの公式ドキュメントです。CodeQL などの解析の考え方と、アラートの確認方法が解説されています。",
    details: [
      "コードを解析して脆弱性のパターンを検出する仕組みを解説",
      "プルリクエストやスケジュールでの実行を設定できる",
      "検出結果はアラートとして追跡・管理できる",
    ],
    practicalTip:
      "導入初期は既定のクエリ範囲から始め、誤検出の傾向を見ながら対象や深刻度の扱いを調整します。",
    docUrl: "https://docs.github.com/en/code-security/concepts/code-scanning/code-scanning",
  },
  {
    id: "secret-scanning",
    category: "設計・プライバシー・セキュリティ",
    name: "シークレット スキャン",
    summary:
      "リポジトリ内に混入した秘密情報を検出するシークレット スキャンの公式ドキュメントです。検出対象のパターンや、アラートへの対応方法が解説されています。",
    details: [
      "API キーやトークンなどのパターンを検出する",
      "プッシュ時の保護と組み合わせる考え方も案内される",
      "検出された秘密情報の失効と差し替えが対応の基本になる",
    ],
    practicalTip:
      "検出されたら「消す」だけでなく、漏れた前提で失効・再発行までを 1 セットの手順にしておきます。",
    docUrl: "https://docs.github.com/en/code-security/concepts/secret-security/secret-scanning",
  },
  {
    id: "fix-vulnerabilities",
    category: "設計・プライバシー・セキュリティ",
    name: "脆弱性の報告と修正",
    summary:
      "報告された脆弱性への対応手順をまとめた公式ドキュメントです。プライベートな報告の受け付けから、修正とアドバイザリ公開までの流れが案内されています。",
    details: [
      "脆弱性を非公開で受け付ける仕組みを解説",
      "修正作業を一時的な非公開フォークで行う方法を案内",
      "修正後のセキュリティ アドバイザリ公開も扱う",
    ],
    practicalTip:
      "公開リポジトリでは、報告窓口（プライベート脆弱性報告）を有効化しておくことが、発見者との安全な連携の前提になります。",
    docUrl: "https://docs.github.com/en/code-security/how-tos/report-and-fix-vulnerabilities/fix-reported-vulnerabilities",
  },
  {
    id: "two-factor",
    category: "設計・プライバシー・セキュリティ",
    name: "2 要素認証",
    summary:
      "アカウントを守る 2 要素認証（2FA）の公式ドキュメントです。認証アプリやセキュリティ キーなどの方式、リカバリの考え方が解説されています。",
    details: [
      "パスワードに加えて 2 つ目の要素でサインインを守る仕組みを解説",
      "認証アプリ・SMS・セキュリティ キーなどの方式を案内",
      "リカバリ コードの保管など、締め出し防止の注意点も扱う",
    ],
    practicalTip:
      "2FA の設定と同時にリカバリ手段を安全な場所へ保管し、端末変更時の手順まで確認しておきます。",
    docUrl: "https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/about-two-factor-authentication",
  },
  {
    id: "code-security-overview",
    category: "設計・プライバシー・セキュリティ",
    name: "コード セキュリティ全体像",
    summary:
      "GitHub のセキュリティとコード品質に関する公式ドキュメントの入口です。サプライチェーン、コード スキャン、シークレット管理など、機能群の全体像が整理されています。",
    details: [
      "セキュリティ機能群の位置づけと入口がまとまっている",
      "対象リポジトリやプランで使える機能を確認できる",
      "設定の進め方を示すハウツー群へたどれる",
    ],
    practicalTip:
      "個別機能を入れる前にこの入口で全体像を押さえ、依存関係・コード・秘密情報の 3 面から優先順位を付けます。",
    docUrl: "https://docs.github.com/en/code-security",
  },
];

export const practicalExamples: PracticalExample[] = [
  {
    id: "first-repository",
    category: "リポジトリ・公開",
    title: "新規リポジトリを作成して初回公開する",
    scene: "新しいプロジェクトの置き場所として、公開範囲を決めてリポジトリを作成し、最初のファイル群を公開する場面です。",
    usedFeatures: ["リポジトリの基本", "GitHub 入門（Get started）", "Git の基礎"],
    prompt:
      "入口: GitHub で新規リポジトリを作成 → 公開範囲と初期ファイル（README / .gitignore / ライセンス）を選択 → ローカルへクローンして初回コミットをプッシュ",
    workflowSteps: [
      "用途に合わせて公開範囲（パブリック／プライベート）を決める",
      "リポジトリを作成し、README と .gitignore の初期設定を行う",
      "ローカルにクローンし、プロジェクトの初期ファイルを追加する",
      "初回コミットを作成してプッシュする",
      "説明文（About）とトピックを設定し、リポジトリの顔を整える",
    ],
    checkPoints: [
      "秘密情報（API キーや認証情報）が初期ファイルに含まれていないか",
      "公開範囲が情報の性質と合っているか",
    ],
  },
  {
    id: "pr-review-flow",
    category: "レビュー・共同開発",
    title: "プルリクエストでレビューしてマージする",
    scene: "機能追加の変更をブランチで作業し、レビューとチェックを経て対象ブランチへ取り込む場面です。",
    usedFeatures: ["Pull Requests", "プルリクエスト レビュー", "GitHub CLI"],
    prompt:
      "入口: 作業ブランチを作成 → 変更をコミットしてプッシュ → プルリクエストを作成し、目的と確認方法を記載 → レビューとチェック通過後にマージ",
    workflowSteps: [
      "対象ブランチから作業ブランチを作成する",
      "変更を小さなコミットに分けてプッシュする",
      "プルリクエストを作成し、目的・変更点・確認方法を書く",
      "レビュアーを指定し、指摘に対応する",
      "必須チェックの通過を確認してマージする",
    ],
    checkPoints: [
      "変更範囲がプルリクエストの目的と一致しているか",
      "マージ条件（承認・チェック）が満たされているか",
    ],
  },
  {
    id: "issue-project-tracking",
    category: "レビュー・共同開発",
    title: "Issue と Projects でタスクを管理する",
    scene: "やるべき作業を Issue に起票し、Projects のボードで進捗を見える化して運用する場面です。",
    usedFeatures: ["GitHub Issues", "GitHub Projects", "GitHub Discussions"],
    prompt:
      "入口: Issue テンプレートで起票 → ラベルと担当者を設定 → Projects ボードに載せてステータスを更新 → 完了したらプルリクエストとひも付けて閉じる",
    workflowSteps: [
      "Issue テンプレートに沿って作業を起票する",
      "ラベル・マイルストーン・担当者を設定する",
      "Projects に追加し、ステータスを進捗に合わせて更新する",
      "対応するプルリクエストをひも付けて変更と作業を結ぶ",
      "完了条件を満たしたら Issue を閉じる",
    ],
    checkPoints: [
      "起票内容に再現手順や完了条件が書かれているか",
      "ボードのステータスと実際の進捗がずれていないか",
    ],
  },
  {
    id: "actions-ci",
    category: "自動化・運用",
    title: "GitHub Actions で CI を回す",
    scene: "プッシュやプルリクエストのたびにテストとビルドを自動実行し、結果をマージ条件に組み込む場面です。",
    usedFeatures: ["GitHub Actions の基本", "GitHub Actions", "Pull Requests"],
    prompt:
      "入口: .github/workflows にワークフローを定義 → プッシュで実行されることを確認 → 失敗時の通知と直し方を決める → ブランチ保護と組み合わせて必須チェック化",
    workflowSteps: [
      "対象イベント（プッシュ／プルリクエスト）とジョブを決める",
      "ワークフロー ファイルを作成してリポジトリに入れる",
      "実行結果を確認し、失敗ケースを再現・修正する",
      "必要なジョブをブランチ保護の必須チェックに設定する",
      "実行分数の消費を定期的に確認する",
    ],
    checkPoints: [
      "秘密情報をワークフローのログに出力していないか",
      "外部アクションの利用は出所とバージョンを確認したか",
    ],
  },
  {
    id: "pages-publish",
    category: "自動化・運用",
    title: "GitHub Pages でドキュメントサイトを公開する",
    scene: "プロジェクトのドキュメントや静的サイトを、リポジトリからそのまま Web に公開する場面です。",
    usedFeatures: ["GitHub Pages", "GitHub Actions の基本"],
    prompt:
      "入口: 公開元（ブランチ／Actions）を選択 → サイトの生成方法を決める → 公開 URL で表示を確認 → 更新手順を README に残す",
    workflowSteps: [
      "公開してよい情報だけが対象リポジトリに含まれるか確認する",
      "Pages の公開元とビルド方法を設定する",
      "公開された URL で表示とリンクを確認する",
      "独自ドメインを使う場合は DNS と HTTPS を設定する",
      "更新の手順と担当をドキュメントに残す",
    ],
    checkPoints: [
      "非公開にすべき情報が公開対象に混ざっていないか",
      "公開 URL が想定どおりの範囲に届いているか",
    ],
  },
  {
    id: "security-baseline",
    category: "セキュリティ・管理",
    title: "Dependabot とシークレット スキャンで守る",
    scene: "公開・非公開を問わず、依存関係の脆弱性と秘密情報の混入を継続的に検出できる状態を作る場面です。",
    usedFeatures: ["Dependabot アラート", "シークレット スキャン", "コード セキュリティ全体像"],
    prompt:
      "入口: セキュリティ機能の有効化状況を確認 → Dependabot アラートを有効化 → シークレット スキャンの検出結果を棚卸し → 対応手順をチームで決める",
    workflowSteps: [
      "対象リポジトリのセキュリティ設定の現状を確認する",
      "Dependabot アラートを有効化し、既存アラートを深刻度順に整理する",
      "シークレット スキャンの検出有無を確認する",
      "検出時の対応（失効・差し替え・修正）の手順を決める",
      "定期的にアラートを棚卸しする運用を決める",
    ],
    checkPoints: [
      "検出された秘密情報を「削除」で済ませず失効まで行ったか",
      "アラートの対応期限と担当が決まっているか",
    ],
  },
];

export const githubProcedures: ProcedureItem[] = [
  {
    surface: "GitHub Web",
    keysOrCommand: "新規リポジトリの作成",
    action: "公開範囲と初期ファイルを設定してリポジトリを作成する",
    notes: "README や .gitignore は作成時に追加できる",
  },
  {
    surface: "GitHub CLI",
    keysOrCommand: "gh repo clone",
    action: "リポジトリをローカルへクローンする",
    notes: "認証済みの gh では SSH / HTTPS を意識せず取得できる",
  },
  {
    surface: "GitHub CLI",
    keysOrCommand: "gh pr create",
    action: "現在のブランチからプルリクエストを作成する",
    notes: "タイトルと本文はオプションや対話形式で指定できる",
  },
  {
    surface: "GitHub CLI",
    keysOrCommand: "gh pr merge",
    action: "プルリクエストをマージする",
    notes: "マージ方法（マージ／スカッシュ／リベース）を選べる",
  },
  {
    surface: "GitHub CLI",
    keysOrCommand: "gh issue create",
    action: "Issue を起票する",
    notes: "ラベルや担当者もコマンドから設定できる",
  },
  {
    surface: "GitHub CLI",
    keysOrCommand: "gh release create",
    action: "タグを指定してリリースを作成する",
    notes: "配布ファイルの添付やノートの下書きも指定できる",
  },
  {
    surface: "GitHub Web",
    keysOrCommand: "ブランチ保護ルールの設定",
    action: "対象ブランチにレビュー承認や必須チェックを設定する",
    notes: "ルールセットへの移行案内が出る場合がある",
  },
  {
    surface: "GitHub Web",
    keysOrCommand: "Dependabot の有効化",
    action: "依存関係の脆弱性アラートを有効化する",
    notes: "設定はリポジトリのセキュリティ設定から行う",
  },
  {
    surface: "GitHub Web",
    keysOrCommand: "2 要素認証の設定",
    action: "アカウント設定から 2FA を有効化する",
    notes: "リカバリ コードの保管まで行う",
  },
  {
    surface: "GitHub Web",
    keysOrCommand: "GitHub Pages の公開設定",
    action: "公開元を選んでサイトを公開する",
    notes: "独自ドメインは DNS 設定とセットで行う",
  },
  {
    surface: "GitHub Web",
    keysOrCommand: "Actions ワークフローの追加",
    action: ".github/workflows に YAML を追加して自動化を有効化する",
    notes: "テンプレートから作成することもできる",
  },
  {
    surface: "GitHub Docs",
    keysOrCommand: "REST API リファレンスの確認",
    action: "操作したいリソースのエンドポイントと認証方法を確認する",
    notes: "自動化の実装前にレート制限も確認する",
  },
];

export const githubChecklists: ChecklistTemplate[] = [
  {
    id: "repo-publish-checklist",
    title: "リポジトリ公開前チェックリスト",
    filePath: "GitHub > リポジトリ設定",
    description:
      "リポジトリを新規作成・公開する前に、公開範囲と初期設定の抜け漏れを確認するための汎用チェックリストです。",
    code: `［公開前チェック］
□ 公開範囲（パブリック / プライベート）が用途と合っている
□ 秘密情報（キー・トークン・個人情報）が含まれていない
□ README に目的と使い方が書かれている
□ .gitignore で生成物や依存フォルダを除外している
□ ライセンスの要否を判断済み（公開リポジトリ）
□ About（説明・トピック）を設定済み`,
  },
  {
    id: "pr-checklist",
    title: "プルリクエスト運用チェックリスト",
    filePath: "GitHub > Pull Requests",
    description:
      "プルリクエストの作成からマージまでの品質を保つため、作成者とレビュアーの双方で確認するチェックリストです。",
    code: `［PR チェック］
□ 変更の目的と確認方法が本文に書かれている
□ 変更範囲が目的と一致し、無関係な変更が混ざっていない
□ CI（必須チェック）がすべて成功している
□ レビュアーを指定し、指摘への対応が完了している
□ マージ方法（マージ / スカッシュ / リベース）を選定済み`,
  },
  {
    id: "security-checklist",
    title: "セキュリティ設定チェックリスト",
    filePath: "GitHub > Settings / Security",
    description:
      "アカウントとリポジトリの基本的なセキュリティ設定を確認するためのチェックリストです。",
    code: `［セキュリティ設定チェック］
□ アカウントの 2 要素認証を有効化し、リカバリ手段を保管済み
□ Dependabot アラートを有効化済み
□ シークレット スキャンの検出結果を確認済み
□ ブランチ保護（承認・必須チェック）を設定済み
□ コラボレーターの権限が最小限になっている
□ 不要になったアクセス トークンを失効済み`,
  },
  {
    id: "release-checklist",
    title: "リリース公開チェックリスト",
    filePath: "GitHub > Releases",
    description:
      "新しいバージョンをリリースとして公開する際に、配布物と案内の抜け漏れを確認するチェックリストです。",
    code: `［リリース公開チェック］
□ バージョン タグの付け方（命名規則）が決まっている
□ リリースノートに変更点・移行方法・既知の問題を記載
□ 配布ファイル（バイナリ等）の添付を確認済み
□ プレリリース / 正式版の区別が正しい
□ 公開後に利用者へ案内する手段を決めている`,
  },
];

export const githubFaqs: FaqItem[] = [
  {
    id: "faq-free-plan",
    category: "基本・登録",
    question: "GitHub は無料でどこまで使えますか？",
    answer:
      "GitHub Free は $0 で、無制限のパブリック／プライベート リポジトリ、Dependabot、月 2,000 分の CI/CD を含むと公式料金ページに記載されています。有料プラン（Team は $4 / ユーザー / 月、Enterprise は $21 / ユーザー / 月）では、リポジトリ ルールや高度な管理・セキュリティ機能が追加されます。",
  },
  {
    id: "faq-start",
    category: "基本・登録",
    question: "GitHub の使い始めはどこから学べますか？",
    answer:
      "GitHub Docs の Get started（入門）が公式の入口です。アカウントの作成からリポジトリ、ブランチ、プルリクエストの基本の流れを順に学べます。実操作で学びたい場合は GitHub Learn のコースも用意されています。",
  },
  {
    id: "faq-git-vs-github",
    category: "基本・登録",
    question: "Git と GitHub の違いは何ですか？",
    answer:
      "Git は手元の環境で動くバージョン管理システム、GitHub は Git のリポジトリをホスティングし、プルリクエストや Issue などの共同作業機能を提供するサービスです。公式ドキュメントの「Git について」が両者の関係を解説しています。",
  },
  {
    id: "faq-copilot-price",
    category: "基本・登録",
    question: "GitHub Copilot の料金はどうなっていますか？",
    answer:
      "公式 Copilot ページでは、個人向けプランは $10 / 月と表記されています。組織向けのプランも用意されており、使える機能や管理方法はプランで異なります。最新の料金と条件は公式ページとドキュメントで確認してください。",
  },
  {
    id: "faq-pr-merge",
    category: "開発・共同開発",
    question: "プルリクエストのマージ方法にはどんな種類がありますか？",
    answer:
      "通常のマージ、スカッシュ マージ、リベース マージの 3 種類が公式ドキュメントで案内されています。履歴の残し方が異なるため、リポジトリやチームの運用方針に合わせて選びます。ブランチ保護と組み合わせると、承認やチェックをマージの条件にできます。",
  },
  {
    id: "faq-issue-vs-discussion",
    category: "開発・共同開発",
    question: "Issue と Discussions はどう使い分けますか？",
    answer:
      "やることが決まっている作業や不具合の追跡は Issues、質問や相談、意見交換は Discussions が向いています。Discussions には回答としてマークする仕組みがあり、解決した質問が後から参照しやすくなります。",
  },
  {
    id: "faq-cli-vs-web",
    category: "開発・共同開発",
    question: "GitHub CLI を使う利点は何ですか？",
    answer:
      "プルリクエストや Issue、リリースの操作をターミナルから実行でき、ブラウザとの行き来が減ります。操作をコマンドとして残せるため、手順の共有やスクリプト化がしやすいのも利点です。全コマンドの仕様は公式マニュアルにまとまっています。",
  },
  {
    id: "faq-actions-minutes",
    category: "開発・共同開発",
    question: "GitHub Actions の実行分数はプランでどう変わりますか？",
    answer:
      "公式料金ページでは、GitHub Free に月 2,000 分の CI/CD が含まれると記載されています。セルフホスト型ランナーを使う場合の扱いなど、詳細は Actions と課金の公式ドキュメントで確認してください。",
  },
  {
    id: "faq-pages-scope",
    category: "開発・共同開発",
    question: "GitHub Pages で公開する範囲に注意点はありますか？",
    answer:
      "Pages で公開される内容は Web 上に公開されます。リポジトリの公開範囲と公開してよい情報を先に確認し、非公開にすべき情報は対象リポジトリに含めないことが基本です。公開元や独自ドメインの設定方法は公式ドキュメントにまとまっています。",
  },
  {
    id: "faq-dependabot",
    category: "セキュリティ・管理",
    question: "Dependabot アラートとは何ですか？",
    answer:
      "依存しているパッケージに脆弱性が見つかったときに通知する仕組みです。アラートでは深刻度や影響範囲を確認でき、修正を支援するプルリクエストの自動作成と組み合わせられます。対応の優先度付けは公式ドキュメントの案内が参考になります。",
  },
  {
    id: "faq-secret-leak",
    category: "セキュリティ・管理",
    question: "秘密情報をコミットしてしまったらどうしますか？",
    answer:
      "履歴から消すだけでは不十分で、漏れた前提でそのキーやトークンを失効し、再発行することが基本です。シークレット スキャンを有効化しておくと、混入の検出を早められます。対応手順は公式ドキュメントのシークレット スキャンと脆弱性対応の案内を確認してください。",
  },
  {
    id: "faq-2fa",
    category: "セキュリティ・管理",
    question: "2 要素認証は設定すべきですか？",
    answer:
      "アカウント保護の基本として、公式ドキュメントで設定方法が案内されています。認証アプリやセキュリティ キーなどの方式を選べます。設定時はリカバリ コードを安全に保管し、端末変更時に締め出されないよう手順を確認しておくことが大切です。",
  },
];
