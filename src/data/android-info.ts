// Android情報局のコンテンツデータ
// 出どころ: Google 公式ページ（いずれも 2026-12-03 に GET で最終遷移先 URL・
// HTTP 200・ページタイトルを実測確認済み）。
// - Android 開発者向け入口: 「Android Developers」https://developer.android.com/?hl=en
// - Android Studio: https://developer.android.com/studio?hl=en ／
//   リリースページ https://developer.android.com/studio/releases?hl=en
//   （確認時点の安定版は「Android Studio Rabbit 2」と同ページに表記）
// - バージョンと API レベル: Android 16 = API 36 / Android 15 = API 35 /
//   Android 14 = API 34 / Android 13 = API 33 は、ターゲット API 要件ページ
//   https://developer.android.com/google/play/requirements/target-sdk?hl=en と
//   Play Console ヘルプ https://support.google.com/googleplay/android-developer/answer/11926878
//   の表記で確認。2026年8月31日以降、新規アプリとアップデートは API 36 以上が必須、
//   既存アプリは API 35 以上で新規ユーザーへの提供を継続でき、
//   2026年11月1日までの延長申請が可能、と両ページに記載。
// - Android 17: 公式の Android 17 ページと SDK セットアップガイド
//   https://developer.android.com/about/versions/17/setup-sdk?hl=en が公開され
//   ベータ版が提供中。API レベルの数値は確認した公式ページに明記がないため本ページでは記載しない。
// - 開発者登録料: 「Get started with Play Console」
//   https://support.google.com/googleplay/android-developer/answer/6112435
//   （US$25 の一回限りの登録料と同ページに表記）
// - サービス手数料: 「Service fees」
//   https://support.google.com/googleplay/android-developer/answer/112622
//   （年間収益の最初の $1M までは 15%、超過分は 30%、自動更新サブスクリプションは 15% と概要に表記）
// - Play App Signing: https://support.google.com/googleplay/android-developer/answer/9842756
// - テスト トラック: https://support.google.com/googleplay/android-developer/answer/9845334
// - データ セーフティ: https://support.google.com/googleplay/android-developer/answer/10787469
// - 配布ダッシュボード: https://developer.android.com/about/dashboards?hl=en
//   （ページ内に「Last updated 2026-10-06 UTC」と表記）
// - AOSP: https://source.android.com/docs/setup/about?hl=en ／
//   セキュリティ ブリテン https://source.android.com/docs/security/bulletin?hl=en
// ※ developer.android.com / source.android.com の URL は、ブラウザ UA では
//   auto_signin パラメータが付与され、素のリクエストではロケール hl が付くため、
//   本ハブでは ?hl=en を付けた英語版 URL を正本として固定しています
//   （tests/android-info.test.mjs がデフォルト fetch で最終 URL 一致を実測）。
// ※ リダイレクトが実測された旧 URL は使っていません:
//   Compose の旧 Jetpack 配下パス → /compose、初回アプリ作成の旧 training パス → Codelab の URL、
//   WorkManager の旧 topic パス → /develop/background-work/background-tasks/persistent、
//   vitals の旧 topic パス → /google/play/vitals、
//   AGP リリースノートへ転送される旧パス → 最新版へ移動し続けるため不採用、
//   source.android.com のルート → サインインエラーへ転送されるため /docs を使用。
//   ポリシーセンター本体は本ハブの検証対象ホスト外のため未掲載で、
//   ポリシー関連は Play Console ヘルプ経由で案内しています。
// ※ 対象は Google の Android アプリ開発（Android Studio / Kotlin / Jetpack Compose /
//   Google Play 配布）に限定しています。
// ※ 架空の社内制度・数値・事例は記載せず、公式仕様に基づく解説と汎用的な実務手順のみを掲載しています。
// ※ バージョン・料金・要件は確認日時点の公式表記であり、最新は各公式ページで確認してください。

export type EntryPointId = "studio" | "kotlin" | "compose" | "console" | "aosp";

export interface AndroidEntryPoint {
  id: EntryPointId;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  highlights: string[];
  recommendedFor: string;
  docUrl: string;
}

export interface AndroidVersion {
  id: string;
  name: string;
  apiLevel: string;
  positioning: string;
  note: string;
  docUrl: string;
}

export interface AndroidProgramPlan {
  id: string;
  name: string;
  price: string;
  audience: string;
  highlights: string[];
  docUrl: string;
}

export interface DistributionRow {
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

export interface AndroidFeature {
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
  | "申請・公開"
  | "テスト・配布"
  | "運用・更新"
  | "審査・プライバシー";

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
  category: "基本・登録" | "開発・配布" | "審査・プライバシー";
  question: string;
  answer: string;
}

export const officialDocLinks = [
  { label: "Android Developers", href: "https://developer.android.com/?hl=en" },
  { label: "Android Studio", href: "https://developer.android.com/studio?hl=en" },
  { label: "Android バージョン一覧", href: "https://developer.android.com/about/versions?hl=en" },
  { label: "Android 16", href: "https://developer.android.com/about/versions/16?hl=en" },
  { label: "Jetpack Compose", href: "https://developer.android.com/compose?hl=en" },
  { label: "Kotlin と Android", href: "https://developer.android.com/kotlin?hl=en" },
  { label: "Kotlin 公式サイト", href: "https://kotlinlang.org/" },
  { label: "Google Play Console", href: "https://developer.android.com/distribute/console?hl=en" },
  { label: "アプリの公開", href: "https://developer.android.com/studio/publish?hl=en" },
  { label: "ターゲット API レベル要件", href: "https://developer.android.com/google/play/requirements/target-sdk?hl=en" },
  { label: "Play Console ヘルプ", href: "https://support.google.com/googleplay/android-developer/" },
  { label: "データ セーフティ", href: "https://support.google.com/googleplay/android-developer/answer/10787469" },
  { label: "配布ダッシュボード", href: "https://developer.android.com/about/dashboards?hl=en" },
  { label: "アプリの配布（Distribute）", href: "https://developer.android.com/distribute?hl=en" },
  { label: "AOSP ドキュメント", href: "https://source.android.com/docs?hl=en" },
  { label: "Android セキュリティ ブリテン", href: "https://source.android.com/docs/security/bulletin?hl=en" },
  { label: "Android 公式サイト", href: "https://www.android.com/" },
];

export const androidEntryPoints: AndroidEntryPoint[] = [
  {
    id: "studio",
    name: "Android Studio",
    badge: "統合開発環境",
    tagline: "Android アプリ開発の中心になる Google 公式 IDE",
    description:
      "Android Studio は Android アプリ開発のための公式の統合開発環境です。コード編集、レイアウト確認、エミュレータでの動作確認、デバッグ、ビルドと署名、Google Play へ提出するアプリバンドルの生成までを 1 つの環境で行えます。",
    highlights: [
      "Android Developers 公式サイトから入手できる",
      "確認時点の安定版は Android Studio Rabbit 2（公式リリースページ表記）",
      "エミュレータで実機なしでも動作確認ができる",
    ],
    recommendedFor: "すべての Android アプリ開発の起点",
    docUrl: "https://developer.android.com/studio?hl=en",
  },
  {
    id: "kotlin",
    name: "Kotlin",
    badge: "公式言語",
    tagline: "Android 開発の公式プログラミング言語",
    description:
      "Kotlin は Android アプリ開発の公式言語として Google が案内しているプログラミング言語です。言語仕様や標準ライブラリのリファレンスは Kotlin 公式サイトに、Android での使い方のガイドは Android Developers に整備されています。",
    highlights: [
      "Android Developers に「Kotlin と Android」の解説ページがある",
      "Kotlin 公式サイトに Android 向けの入門ガイドがある",
      "非同期処理にはコルーチンなど Android 向けの解説が公式に用意されている",
    ],
    recommendedFor: "Android アプリの実装言語としての学習・参照",
    docUrl: "https://kotlinlang.org/docs/android-overview.html",
  },
  {
    id: "compose",
    name: "Jetpack Compose",
    badge: "UI ツールキット",
    tagline: "宣言的に UI を構築するモダンなツールキット",
    description:
      "Jetpack Compose は、Kotlin で宣言的に UI を構築するためのモダンなツールキットです。画面の状態に応じて UI を記述するスタイルで、Android Developers のガイドとサンプルから学べます。",
    highlights: [
      "状態駆動の宣言的な UI 記述が基本になる",
      "レイアウト・マテリアルデザイン・ナビゲーションなどのガイドが揃う",
      "既存の View ベース画面と併用する進め方も案内されている",
    ],
    recommendedFor: "新規画面の UI 構築、モダンな UI への移行",
    docUrl: "https://developer.android.com/compose?hl=en",
  },
  {
    id: "console",
    name: "Google Play Console",
    badge: "配布管理コンソール",
    tagline: "アプリの公開・テスト・分析を管理する Web コンソール",
    description:
      "Google Play Console は、Google Play で配布するアプリを管理するための公式 Web コンソールです。アプリの作成、リリースの提出、テスト トラックの運用、価格と配布地域の設定、統計や Android vitals の確認までをここで行います。",
    highlights: [
      "本番・テスト各トラックへのリリースを作成・管理できる",
      "データ セーフティなど公開に必要な申告を入力できる",
      "売上・インストール数・品質指標のレポートを確認できる",
    ],
    recommendedFor: "アプリの申請・公開・運用管理全般",
    docUrl: "https://developer.android.com/distribute/console?hl=en",
  },
  {
    id: "aosp",
    name: "AOSP",
    badge: "プラットフォーム ソース",
    tagline: "Android OS そのもののソースとドキュメント",
    description:
      "AOSP（Android Open Source Project）は、Android プラットフォーム自体のソースコードとドキュメントを公開するプロジェクトです。OS のアーキテクチャ、セキュリティ ブリテン、互換性の定義など、プラットフォーム側の一次情報がここにあります。",
    highlights: [
      "プラットフォームのアーキテクチャやセキュリティの一次情報を参照できる",
      "セキュリティ ブリテン（脆弱性修正情報）が公開される",
      "端末組み込みやプラットフォーム開発の入口になる",
    ],
    recommendedFor: "プラットフォーム理解、組み込み・端末開発、セキュリティ情報の確認",
    docUrl: "https://source.android.com/docs/setup/about?hl=en",
  },
];

export const androidVersions: AndroidVersion[] = [
  {
    id: "android-17",
    name: "Android 17",
    apiLevel: "—",
    positioning: "次期バージョン（ベータ版を提供中）",
    note: "公式の Android 17 ページと SDK セットアップガイドが公開されている。API レベルの数値は確認した公式ページに明記がないため本ページでは記載しない",
    docUrl: "https://developer.android.com/about/versions/17/setup-sdk?hl=en",
  },
  {
    id: "android-16",
    name: "Android 16",
    apiLevel: "API 36",
    positioning: "最新の正式版",
    note: "2026年8月31日以降、新規アプリとアップデートの提出には Android 16（API 36）以上をターゲットにすることが必須（ターゲット API 要件ページ）",
    docUrl: "https://developer.android.com/about/versions/16?hl=en",
  },
  {
    id: "android-15",
    name: "Android 15",
    apiLevel: "API 35",
    positioning: "既存アプリの提供継続ライン",
    note: "既存アプリが新しいユーザーへ提供を続けるには API 35 以上をターゲットにする必要がある（ターゲット API 要件ページ）",
    docUrl: "https://developer.android.com/about/versions/15?hl=en",
  },
  {
    id: "android-14",
    name: "Android 14",
    apiLevel: "API 34",
    positioning: "Android TV / XR アプリの必須ターゲット",
    note: "Android TV と Android XR アプリは API 34 以上が必須と要件ページに記載",
    docUrl: "https://developer.android.com/about/versions/14?hl=en",
  },
  {
    id: "android-13",
    name: "Android 13",
    apiLevel: "API 33",
    positioning: "提供終了の対象になる旧ライン",
    note: "API 33 以下をターゲットにする既存アプリは、より新しい OS のユーザーへ提供できなくなるとヘルプに記載",
    docUrl: "https://developer.android.com/about/versions/13?hl=en",
  },
];

export const androidProgramPlans: AndroidProgramPlan[] = [
  {
    id: "developer-account",
    name: "Google Play Console 開発者登録",
    price: "$25（一度のみ）",
    audience: "個人・組織",
    highlights: [
      "Google Play でアプリを公開するために必要な開発者アカウントの登録料（公式ヘルプ表記）",
      "支払い方法や登録手順は Play Console ヘルプに記載されている",
      "登録には Google Play デベロッパー販売・配布契約への同意が含まれる",
    ],
    docUrl: "https://support.google.com/googleplay/android-developer/answer/6112435",
  },
  {
    id: "service-fee",
    name: "サービス手数料",
    price: "15% / 30%",
    audience: "有料アプリ・アプリ内課金",
    highlights: [
      "年間収益の最初の $1M までは 15%、超過分は 30%（公式ヘルプの概要表記）",
      "プログラムへの参加により、大半の開発者は 15% 以下の手数料の対象になると公式ヘルプに記載",
      "地域やプログラムで扱いが異なるため、最新は公式ページで確認する",
    ],
    docUrl: "https://support.google.com/googleplay/android-developer/answer/112622",
  },
  {
    id: "subscriptions",
    name: "サブスクリプション手数料",
    price: "15%",
    audience: "自動更新サブスクリプション",
    highlights: [
      "自動更新サブスクリプションは、開発者の収益額にかかわらず 15%（公式ヘルプの概要表記）",
      "対象条件の詳細は公式ヘルプのサービス手数料ページで確認する",
    ],
    docUrl: "https://support.google.com/googleplay/android-developer/answer/112622",
  },
];

export const distributionComparison: DistributionRow[] = [
  {
    surface: "本番公開（Google Play）",
    entryPoint: "Google Play Console",
    scope: "Google Play の全ユーザー",
    bestUseCase: "一般公開・販売",
  },
  {
    surface: "オープン テスト",
    entryPoint: "Google Play Console",
    scope: "Play 上で参加を希望するユーザー",
    bestUseCase: "大規模なベータ検証とフィードバック収集",
  },
  {
    surface: "クローズド テスト",
    entryPoint: "Google Play Console",
    scope: "招待したテスター（トラック単位で管理）",
    bestUseCase: "限定公開前の検証",
  },
  {
    surface: "内部テスト",
    entryPoint: "Google Play Console",
    scope: "開発チーム内のテスター",
    bestUseCase: "開発中の素早い動作確認",
  },
  {
    surface: "AOSP ベースの独自配布",
    entryPoint: "自社の配布基盤",
    scope: "自社デバイス・特定用途",
    bestUseCase: "ストアを介さない配布・組み込み用途",
  },
];

export const androidFeatures: AndroidFeature[] = [
  {
    id: "studio-intro",
    category: "導入・開発環境",
    name: "Android Studio 入門",
    summary:
      "Android Studio の公式入門ページです。プロジェクトの構成、コード編集、レイアウトのプレビュー、ビルドと実行、デバッグなど、IDE の基本的な使い方の入口がまとまっています。",
    details: [
      "プロジェクトとモジュールの構成の考え方を解説",
      "エミュレータと実機での実行・デバッグの入口を案内",
      "プロファイリングなど品質確認ツールの入口も示される",
    ],
    practicalTip:
      "初めての環境構築では、入門ページの流れに沿ってサンプルプロジェクトを実行できるところまで進めると、以降の学習が安定します。",
    docUrl: "https://developer.android.com/studio/intro?hl=en",
  },
  {
    id: "studio-releases",
    category: "導入・開発環境",
    name: "Android Studio リリース",
    summary:
      "Android Studio の公式リリースページです。各バージョンのリリースノートへの入口で、確認時点（2026年12月3日）の安定版は Android Studio Rabbit 2 と表記されています。",
    details: [
      "安定版とプレビュー版それぞれのリリース情報を確認できる",
      "バージョンごとの新機能と修正内容がリリースノートにまとまる",
      "Android Emulator のリリース情報への入口もある",
    ],
    practicalTip:
      "IDE の更新前にはリリースノートで既知の問題を確認し、プロジェクトの Gradle / AGP との組み合わせを把握してから更新します。",
    docUrl: "https://developer.android.com/studio/releases?hl=en",
  },
  {
    id: "first-app",
    category: "導入・開発環境",
    name: "最初のアプリを作る（Codelab）",
    summary:
      "Jetpack Compose で最初の Android アプリを作る公式 Codelab です。プロジェクトの作成から、基本的な UI の組み立て、実行までを手を動かしながら進められます。",
    details: [
      "新規プロジェクトの作成と構成の理解から始まる",
      "Compose の基本的なコンポーザブルとレイアウトを体験できる",
      "エミュレータまたは実機でアプリを実行するまでを扱う",
    ],
    practicalTip:
      "学習の最初は Codelab の完成形をまず動かし、その後に自分の画面へ置き換えていくと理解が定着しやすくなります。",
    docUrl: "https://developer.android.com/codelabs/basic-android-kotlin-compose-first-app?hl=en",
  },
  {
    id: "kotlin-android",
    category: "導入・開発環境",
    name: "Kotlin と Android",
    summary:
      "Android 開発における Kotlin の公式解説ページです。言語の特徴、Android での使い方、学習リソースへの入口がまとまっています。",
    details: [
      "Android 開発で Kotlin を使う前提知識を整理できる",
      "コルーチンなど Android 向けの主要トピックへの入口がある",
      "公式の学習パスやドキュメントへたどれる",
    ],
    practicalTip:
      "言語仕様の詳細は Kotlin 公式ドキュメント、Android 固有の使い方は Android Developers 側、と参照先を分けると迷いません。",
    docUrl: "https://developer.android.com/kotlin?hl=en",
  },
  {
    id: "versions-overview",
    category: "導入・開発環境",
    name: "Android バージョン一覧",
    summary:
      "Android の各リリースを案内する公式ページです。最新リリースへの入口、各バージョンの機能ページ、プレビュー プログラムへの案内がまとまっています。",
    details: [
      "正式版とプレビュー版それぞれの情報へたどれる",
      "バージョンごとの機能ページへの入口が揃う",
      "新しい OS への対応準備の起点になる",
    ],
    practicalTip:
      "対応 OS を判断するときは、この一覧とターゲット API 要件ページ、配布ダッシュボードの 3 点をあわせて確認します。",
    docUrl: "https://developer.android.com/about/versions?hl=en",
  },
  {
    id: "dashboards",
    category: "導入・開発環境",
    name: "配布ダッシュボード",
    summary:
      "Android のバージョン別・API レベル別の端末分布を示す公式ダッシュボードです。ページには「Last updated 2026-10-06 UTC」と表示されています（2026年12月3日確認）。サポートする API レベルの判断材料になります。",
    details: [
      "API レベルごとの累積分布を確認できる",
      "画面サイズや OpenGL バージョンなどの分布も扱う",
      "データの更新日がページに明記される",
    ],
    practicalTip:
      "minSdkVersion を決めるときは、分布データと自アプリの想定ユーザーの端末層をあわせて判断します。",
    docUrl: "https://developer.android.com/about/dashboards?hl=en",
  },
  {
    id: "compose",
    category: "フレームワーク・機能連携",
    name: "Jetpack Compose",
    summary:
      "宣言的 UI ツールキット Jetpack Compose の公式ページです。コンポーザブルの考え方、レイアウト、状態管理、ナビゲーションなど、モダンな UI 構築のガイドが体系化されています。",
    details: [
      "状態に応じて UI を記述する宣言的なモデルを解説",
      "レイアウト・テーマ・アニメーションなどのガイドを収録",
      "View ベースの既存画面との相互運用も案内される",
    ],
    practicalTip:
      "新規画面は Compose を基本にし、既存の View 資産は画面単位で段階的に置き換える進め方が現実的です。",
    docUrl: "https://developer.android.com/compose?hl=en",
  },
  {
    id: "jetpack",
    category: "フレームワーク・機能連携",
    name: "Android Jetpack",
    summary:
      "Android 開発を支えるライブラリ群 Android Jetpack の公式ページです。アーキテクチャ、UI、基盤などのカテゴリごとにライブラリが整理され、各ライブラリのドキュメントへの入口になっています。",
    details: [
      "カテゴリ別にライブラリの役割と入口を確認できる",
      "各ライブラリのリリース情報へたどれる",
      "推奨アーキテクチャと組み合わせる前提で設計されている",
    ],
    practicalTip:
      "必要な機能ごとに公式ライブラリの有無を先に確認すると、車輪の再発明や保守負担の大きい独自実装を避けられます。",
    docUrl: "https://developer.android.com/jetpack?hl=en",
  },
  {
    id: "architecture",
    category: "フレームワーク・機能連携",
    name: "アプリ アーキテクチャ ガイド",
    summary:
      "推奨アプリ アーキテクチャの公式ガイドです。UI レイヤーとデータ レイヤーの分離、単方向データフロー、モジュール化など、保守しやすい構成の原則が解説されています。",
    details: [
      "レイヤー分離と責務の置き方の原則を解説",
      "状態管理とデータの流れ（UDF）の考え方を収録",
      "モジュール化やテストの観点も扱う",
    ],
    practicalTip:
      "新規プロジェクトでは最初にこのガイドの構成を下敷きにし、画面追加のたびに責務の置き場をぶらさないことが大切です。",
    docUrl: "https://developer.android.com/topic/architecture?hl=en",
  },
  {
    id: "coroutines",
    category: "フレームワーク・機能連携",
    name: "Kotlin コルーチン",
    summary:
      "Android での Kotlin コルーチンの公式ガイドです。非同期処理の基本、スコープとディスパッチャ、キャンセルや例外処理など、バックグラウンド処理を安全に書くための考え方がまとまっています。",
    details: [
      "構造化された並行性の考え方とスコープの使い分けを解説",
      "メインスレッドを止めない処理の書き方を収録",
      "テストの観点（ディスパッチャの差し替えなど）も扱う",
    ],
    practicalTip:
      "時間のかかる処理はコルーチンでメインスレッドから外し、ライフサイクルに連動したスコープで管理するのが基本です。",
    docUrl: "https://developer.android.com/kotlin/coroutines?hl=en",
  },
  {
    id: "room",
    category: "フレームワーク・機能連携",
    name: "Room",
    summary:
      "SQLite を抽象化する永続化ライブラリ Room の公式ガイドです。エンティティと DAO の定義、データベースの構築、マイグレーションなど、ローカルデータ保存の基本を解説しています。",
    details: [
      "エンティティ・DAO・データベースの 3 要素で構成するモデルを解説",
      "コンパイル時に SQL を検証できる利点がある",
      "スキーマ変更時のマイグレーション手順も案内される",
    ],
    practicalTip:
      "ローカルの構造化データは Room を第一候補にし、マイグレーションのテストを用意してからスキーマを変更します。",
    docUrl: "https://developer.android.com/training/data-storage/room?hl=en",
  },
  {
    id: "datastore",
    category: "フレームワーク・機能連携",
    name: "DataStore",
    summary:
      "キーと値の小さなデータを保存するための DataStore の公式ガイドです。設定値やフラグのような単純なデータの保存先として、非同期で安全に扱う方法が解説されています。",
    details: [
      "Preferences DataStore と Proto DataStore の 2 形式を解説",
      "コルーチンと Flow を前提にした非同期 API を収録",
      "SharedPreferences からの移行も案内される",
    ],
    practicalTip:
      "設定値のような小さなデータは DataStore、構造化された大量データは Room と使い分けると設計が素直になります。",
    docUrl: "https://developer.android.com/topic/libraries/architecture/datastore?hl=en",
  },
  {
    id: "workmanager",
    category: "フレームワーク・機能連携",
    name: "永続バックグラウンド タスク（WorkManager）",
    shortcutOrSyntax: "WorkManager",
    summary:
      "保証が必要なバックグラウンド処理のための公式ガイドです。WorkManager を中心に、延期可能な処理や定期実行を、OS の制約の中で確実に動かす方法が解説されています。",
    details: [
      "即時・延期・定期といったタスクの種類と選び方を解説",
      "充電中・ネットワーク接続時などの制約条件を指定できる",
      "アプリやデバイスが再起動しても継続する永続処理を扱う",
    ],
    practicalTip:
      "「必ず実行したい処理」は WorkManager、ユーザー操作に即応する処理はコルーチンと、保証の要否で使い分けます。",
    docUrl: "https://developer.android.com/develop/background-work/background-tasks/persistent?hl=en",
  },
  {
    id: "navigation",
    category: "フレームワーク・機能連携",
    name: "Navigation",
    summary:
      "画面遷移を扱う Navigation コンポーネントの公式ガイドです。遷移先の定義、引数の受け渡し、ディープリンクなど、アプリ内の移動を一元的に管理する方法が解説されています。",
    details: [
      "遷移グラフによる画面遷移の見通しの良い管理を解説",
      "型安全な引数の受け渡し方法を収録",
      "ディープリンクで外部から特定画面を開く方法も扱う",
    ],
    practicalTip:
      "画面が増える前に遷移の設計を Navigation に寄せておくと、ディープリンク対応やテストが楽になります。",
    docUrl: "https://developer.android.com/guide/navigation?hl=en",
  },
  {
    id: "hilt",
    category: "フレームワーク・機能連携",
    name: "Hilt（依存性注入）",
    summary:
      "依存性注入ライブラリ Hilt の公式ガイドです。コンポーネントとモジュールの定義、スコープの管理など、オブジェクトの生成と受け渡しを整理する方法が解説されています。",
    details: [
      "アプリケーション全体で共有する依存の管理方法を解説",
      "アクティビティや ViewModel への注入方法を収録",
      "テスト時の差し替えの考え方も扱う",
    ],
    practicalTip:
      "依存の生成を Hilt に寄せると、テストでの差し替えと保守の見通しが良くなります。小規模でも早めの導入が有効です。",
    docUrl: "https://developer.android.com/training/dependency-injection/hilt-android?hl=en",
  },
  {
    id: "play-billing",
    category: "フレームワーク・機能連携",
    name: "Play Billing",
    summary:
      "Google Play の課金システム（Play Billing）の公式ガイドです。消耗型・非消耗型のアイテム、サブスクリプションの販売に必要な統合手順と、テストの方法が解説されています。",
    details: [
      "商品情報の取得から購入フロー、購入の確認までを解説",
      "サブスクリプションのライフサイクル管理を収録",
      "ライセンス テスターを使ったテスト方法も案内される",
    ],
    practicalTip:
      "課金の実装は Play Console 側の商品登録とセットで進め、手数料の扱いはサービス手数料ページとあわせて確認します。",
    docUrl: "https://developer.android.com/google/play/billing?hl=en",
  },
  {
    id: "publish",
    category: "配布・審査・運用",
    name: "アプリの公開",
    summary:
      "アプリを公開するための公式ガイドです。署名済みバンドルの生成から、Google Play Console へのアップロード、公開までの流れが順に解説されています。",
    details: [
      "リリース用ビルドの準備と署名の流れを解説",
      "Android App Bundle でのアップロードを前提にしている",
      "公開前の確認事項への入口が示される",
    ],
    practicalTip:
      "初回公開の前にこのガイドを通読しておくと、署名や構成の不足による手戻りを減らせます。",
    docUrl: "https://developer.android.com/studio/publish?hl=en",
  },
  {
    id: "signing",
    category: "配布・審査・運用",
    name: "アプリへの署名",
    summary:
      "アプリへの署名に関する公式ガイドです。署名鍵の生成と管理、デバッグ用とリリース用の署名の違い、Android Studio での署名手順が解説されています。",
    details: [
      "キーストアと署名鍵の生成手順を解説",
      "リリースビルドへの署名方法を収録",
      "Play App Signing との関係も案内される",
    ],
    practicalTip:
      "アップロード鍵の紛失は公開継続に直結します。キーストアの保管場所とバックアップを運用ルールとして決めておきます。",
    docUrl: "https://developer.android.com/studio/publish/app-signing?hl=en",
  },
  {
    id: "play-app-signing",
    category: "配布・審査・運用",
    name: "Play App Signing",
    summary:
      "アプリ署名鍵を Google が管理する Play App Signing の公式ヘルプです。仕組み、登録手順、アップロード鍵のリセット申請など、運用で必要になる手続きがまとまっています。",
    details: [
      "最終的な署名鍵を Google が保持し、開発者はアップロード鍵で署名する仕組みを解説",
      "新規アプリでの登録手順を収録",
      "アップロード鍵を紛失した際のリセット手続きも案内される",
    ],
    practicalTip:
      "新規公開では Play App Signing の利用が前提になります。アップロード鍵と配布されるアプリの署名鍵が別物である点をチームで共有しておきます。",
    docUrl: "https://support.google.com/googleplay/android-developer/answer/9842756",
  },
  {
    id: "app-bundle",
    category: "配布・審査・運用",
    name: "Android App Bundle",
    summary:
      "Android App Bundle（AAB）の公式ガイドです。端末ごとに最適化された APK を Google Play が生成・配信する仕組みと、モジュール構成の考え方が解説されています。",
    details: [
      "バンドルから端末向け APK を生成する配信モデルを解説",
      "基本モジュールと機能モジュールの構成を収録",
      "サイズ削減や動的配信との関係も案内される",
    ],
    practicalTip:
      "Google Play への提出形式は AAB が前提です。ビルド設定と署名の流れを公開ガイドとあわせて確認します。",
    docUrl: "https://developer.android.com/guide/app-bundle?hl=en",
  },
  {
    id: "target-sdk",
    category: "配布・審査・運用",
    name: "ターゲット API レベル要件",
    summary:
      "Google Play のターゲット API レベル要件の公式ページです。2026年8月31日以降、新規アプリとアップデートは Android 16（API 36）以上をターゲットにすることが必須で、既存アプリは API 35 以上で新規ユーザーへの提供を継続できます。",
    details: [
      "新規・更新・既存アプリそれぞれの要件と期限が表で示される",
      "Wear OS や Android TV などフォームファクタ別の例外も記載される",
      "期限までの対応が難しい場合の延長申請（2026年11月1日まで）も案内される",
    ],
    practicalTip:
      "要件は毎年上がります。新しい Android のベータ公開に合わせて早めに移行ガイドを確認し、提出直前に慌てない計画にします。",
    docUrl: "https://developer.android.com/google/play/requirements/target-sdk?hl=en",
  },
  {
    id: "test-tracks",
    category: "配布・審査・運用",
    name: "テスト トラックの設定",
    summary:
      "内部テスト・クローズド テスト・オープン テストの設定方法を案内する Play Console ヘルプです。テスターの招待方法や、トラック間の昇格の考え方がまとまっています。",
    details: [
      "3 種類のテスト トラックの違いと設定手順を解説",
      "テスターのリストやグループの管理方法を収録",
      "テストから本番への昇格手順も案内される",
    ],
    practicalTip:
      "内部テストで素早く回し、クローズドで限定公開、オープンで大規模検証という段階を踏むと、本番の問題を減らせます。",
    docUrl: "https://support.google.com/googleplay/android-developer/answer/9845334",
  },
  {
    id: "vitals",
    category: "配布・審査・運用",
    name: "Android vitals",
    summary:
      "アプリの安定性とパフォーマンスを測る Android vitals の公式ページです。クラッシュや ANR、起動時間などの指標が Play Console でどのように扱われるかが解説されています。",
    details: [
      "中核的な品質指標（クラッシュ・ANR など）の見方を解説",
      "悪い挙動と判断される考え方を収録",
      "Play Console の品質ページとの関係も案内される",
    ],
    practicalTip:
      "公開後は vitals を定期的に確認し、悪化した指標から優先的に対処すると、品質と評価の悪循環を防げます。",
    docUrl: "https://developer.android.com/google/play/vitals?hl=en",
  },
  {
    id: "design-ui",
    category: "設計・プライバシー・セキュリティ",
    name: "UI デザイン",
    summary:
      "Android の UI デザインに関する公式ページです。レイアウトやテーマなど、プラットフォームに沿った画面設計のガイドへの入口がまとまっています。",
    details: [
      "モバイル向け UI 設計の基本パターンを案内",
      "テーマやスタイルの適用方法への入口がある",
      "さまざまなフォームファクタへの配慮も扱う",
    ],
    practicalTip:
      "独自の見た目を作る前に、公式のデザイン指針と Compose のマテリアル対応を確認すると、プラットフォーム標準から外れにくくなります。",
    docUrl: "https://developer.android.com/design/ui?hl=en",
  },
  {
    id: "data-safety",
    category: "設計・プライバシー・セキュリティ",
    name: "データ セーフティ申告",
    summary:
      "Google Play のデータ セーフティ セクションに情報を提供するための公式ヘルプです。収集・共有するデータの種類と目的を、Play Console のフォームから申告する手順と判断基準が説明されています。",
    details: [
      "申告対象になるデータの種類と用途の分類を解説",
      "「収集」と「共有」の定義と申告時の判断基準を収録",
      "サードパーティ SDK 分を含む申告の考え方も案内される",
    ],
    practicalTip:
      "実際に収集しているデータと申告内容のズレは、信頼と審査の両面で問題になります。解析 SDK の追加時は申告もセットで更新します。",
    docUrl: "https://support.google.com/googleplay/android-developer/answer/10787469",
  },
  {
    id: "permissions",
    category: "設計・プライバシー・セキュリティ",
    name: "権限（パーミッション）の概要",
    summary:
      "Android の権限モデルに関する公式ドキュメントです。通常権限と危険な権限の違い、実行時リクエストの流れ、権限まわりのベストプラクティスが解説されています。",
    details: [
      "権限の保護レベルと分類を解説",
      "実行時に権限をリクエストする手順と作法を収録",
      "必要最小限の権限にするための考え方も案内される",
    ],
    practicalTip:
      "権限は機能に必要な最小限に絞り、なぜ必要かをユーザーが理解できるタイミングでリクエストするのが基本です。",
    docUrl: "https://developer.android.com/guide/topics/permissions/overview?hl=en",
  },
  {
    id: "security-tips",
    category: "設計・プライバシー・セキュリティ",
    name: "セキュリティ チェックリスト",
    summary:
      "アプリのセキュリティを高めるための公式チェックリストです。データの保存、通信、権限、入力の扱いなど、実装時に確認すべき観点が項目別にまとまっています。",
    details: [
      "機密データの保存先と暗号化の観点を収録",
      "ネットワーク通信の安全な扱いを解説",
      "他のアプリや外部入力との境界での注意点も扱う",
    ],
    practicalTip:
      "公開前の確認にこのチェックリストを通すと、典型的な落とし穴を先回りで潰せます。認証情報の保存先は特に念入りに確認します。",
    docUrl: "https://developer.android.com/privacy-and-security/security-tips?hl=en",
  },
  {
    id: "security-bulletin",
    category: "設計・プライバシー・セキュリティ",
    name: "Android セキュリティ ブリテン",
    summary:
      "AOSP が公開する Android セキュリティ ブリテンの入口です。Android デバイスに影響しうる問題への修正情報が、プラットフォーム向けとベンダー向けに整理されて公開されています。",
    details: [
      "プラットフォーム共通の修正情報を確認できる",
      "ベンダー・デバイス固有のブリテンへの入口もある",
      "ブリテンの概要ページで公開の仕組みを解説している",
    ],
    practicalTip:
      "対応 OS の判断や、端末側のセキュリティ パッチ レベルの確認には、このブリテンとセキュリティリリース情報をあわせて見ます。",
    docUrl: "https://source.android.com/docs/security/bulletin?hl=en",
  },
];

export const practicalExamples: PracticalExample[] = [
  {
    id: "first-release",
    category: "申請・公開",
    title: "初めてのアプリを Google Play に公開する",
    scene: "開発が終わった最初のアプリを、開発者登録から本番公開まで一通り進める場面です。",
    usedFeatures: ["Google Play Console", "アプリの公開", "Play App Signing", "データ セーフティ申告"],
    prompt:
      "入口: Play Console で開発者アカウントを登録 → アプリを作成 → 署名済み AAB をアップロード → ストア掲載情報と申告を入力 → 本番トラックへリリース",
    workflowSteps: [
      "開発者アカウントを登録する（登録料 $25・一度のみ、公式ヘルプ表記）",
      "Play Console でアプリを作成し、デフォルト言語とアプリ名を設定する",
      "Android Studio で署名済み Android App Bundle を生成する",
      "本番トラックに AAB をアップロードし、リリースを作成する",
      "ストア掲載情報・価格と配布地域・データ セーフティ申告を入力して公開する",
    ],
    checkPoints: [
      "ターゲット API レベルが現在の要件（API 36 以上）を満たしているか",
      "データ セーフティ申告が、組み込み SDK の収集分まで含めて漏れていないか",
    ],
  },
  {
    id: "play-app-signing",
    category: "申請・公開",
    title: "Play App Signing を前提に署名を整える",
    scene: "新規公開や鍵の見直しにあたって、アプリ署名鍵とアップロード鍵の役割を整理する場面です。",
    usedFeatures: ["Play App Signing", "アプリへの署名", "Android App Bundle"],
    prompt:
      "入口: 署名の公式ガイドで鍵の役割を確認 → アップロード鍵を用意 → Play App Signing の案内に沿って登録",
    workflowSteps: [
      "アプリ署名鍵とアップロード鍵の違いを公式ドキュメントで確認する",
      "キーストアを作成し、安全な保管場所とバックアップを決める",
      "Play App Signing に登録し、アップロード鍵で署名した AAB を用意する",
      "テスト トラックへアップロードして署名まわりのエラーがないか確認する",
    ],
    checkPoints: [
      "キーストアの保管とバックアップの運用が決まっているか",
      "アップロード鍵を紛失した際のリセット手続きを把握しているか",
    ],
  },
  {
    id: "test-tracks",
    category: "テスト・配布",
    title: "テスト トラックで段階的に検証する",
    scene: "公開前のアプリを、内部テストから始めて段階的にテスターを広げながら検証する場面です。",
    usedFeatures: ["テスト トラックの設定", "Google Play Console", "Android vitals"],
    prompt:
      "入口: Play Console のテスト トラックを作成 → 内部テストに AAB をアップロード → クローズド／オープンへ順に広げる",
    workflowSteps: [
      "内部テスト トラックを作成し、開発チームをテスターに登録する",
      "AAB をアップロードし、テスターへ配信する",
      "フィードバックとクラッシュ状況を見て修正版を差し替える",
      "問題がなければクローズド テスト、オープン テストへ段階的に広げる",
      "安定したら本番トラックへ昇格させる",
    ],
    checkPoints: [
      "各トラックの目的とテスター範囲がチームで共有されているか",
      "フィードバックの受け取り窓口と対応方針をテスターに伝えたか",
    ],
  },
  {
    id: "target-api-upgrade",
    category: "運用・更新",
    title: "ターゲット API レベルを引き上げる",
    scene: "Google Play のターゲット API 要件に対応するため、アプリの targetSdkVersion を新しい API レベルへ移行する場面です。",
    usedFeatures: ["ターゲット API レベル要件", "Android バージョン一覧", "ターゲット API 要件（ヘルプ）"],
    prompt:
      "入口: 要件ページで期限と必須レベルを確認 → 新バージョンの移行ガイドで挙動変更を確認 → 実装とテスト → 提出",
    workflowSteps: [
      "要件ページで、現在の必須レベル（2026年8月31日以降は API 36 以上）と期限を確認する",
      "対象バージョンの移行ガイドで、自アプリに関係する挙動変更を洗い出す",
      "targetSdkVersion を引き上げ、変更点に合わせて実装を修正する",
      "テスト トラックで主要画面と権限まわりを動作確認する",
      "本番へ提出し、vitals の変化を観察する",
    ],
    checkPoints: [
      "権限やバックグラウンド処理など、挙動変更の影響範囲を確認したか",
      "期限に間に合わない場合の延長申請（2026年11月1日まで）の要否を判断したか",
    ],
  },
  {
    id: "update-release",
    category: "運用・更新",
    title: "アップデート版を提出・リリースする",
    scene: "公開済みアプリの機能追加や不具合修正を、新しいバージョンとして公開する場面です。",
    usedFeatures: ["Google Play Console", "アプリの公開", "Android vitals"],
    prompt:
      "入口: versionCode を上げて AAB を生成 → テスト トラックで確認 → 本番トラックでリリースを作成し、段階的公開を選択",
    workflowSteps: [
      "バージョンコードを上げ、署名済み AAB を生成する",
      "テスト トラックで修正内容の動作を確認する",
      "本番トラックでリリースを作成し、リリースノートを記入する",
      "段階的公開（ロールアウト率）か一括公開かを選択して公開する",
      "公開後は vitals とレビューの状況を確認する",
    ],
    checkPoints: [
      "ターゲット API 要件など、提出時点のポリシーを満たしているか",
      "段階的公開を使う場合、問題発生時にロールアウトを止める手順を把握したか",
    ],
  },
  {
    id: "data-safety",
    category: "審査・プライバシー",
    title: "データ セーフティを申告する",
    scene: "解析や広告などの SDK を含むアプリについて、Google Play に表示されるデータ セーフティ情報を正確に申告する場面です。",
    usedFeatures: ["データ セーフティ申告", "権限（パーミッション）の概要", "Google Play Console"],
    prompt:
      "入口: アプリと組み込み SDK のデータ収集を棚卸し → Play Console のデータ セーフティ フォームで種類と目的を申告",
    workflowSteps: [
      "自アプリとサードパーティ SDK が収集・共有するデータを洗い出す",
      "データの種類ごとに、収集か共有か、目的と必須かどうかを整理する",
      "Play Console のデータ セーフティ フォームに入力する",
      "プライバシーポリシーの記載と申告内容を突き合わせる",
    ],
    checkPoints: [
      "SDK 側の収集・共有分を含め、申告漏れがないか確認したか",
      "権限の使われ方と申告内容に矛盾がないか",
    ],
  },
];

export const androidProcedures: ProcedureItem[] = [
  {
    surface: "Play Console",
    keysOrCommand: "開発者アカウント登録",
    action: "Google Play で配布するための開発者登録を行う",
    notes: "登録料は $25（一度のみ、公式ヘルプ表記）",
  },
  {
    surface: "Android Studio",
    keysOrCommand: "安定版への更新確認",
    action: "IDE を最新の安定版へ更新する",
    notes: "確認時点の安定版は Android Studio Rabbit 2（公式リリースページ）",
  },
  {
    surface: "Play Console",
    keysOrCommand: "アプリの作成",
    action: "アプリ名とデフォルト言語を設定してアプリを作成する",
    notes: "以降の設定の土台になる",
  },
  {
    surface: "Android Studio",
    keysOrCommand: "署名済み AAB の生成",
    action: "リリース用の Android App Bundle を生成する",
    notes: "アップロード鍵で署名する",
  },
  {
    surface: "Play Console",
    keysOrCommand: "本番トラックへリリース",
    action: "AAB をアップロードし、リリースを作成して公開する",
    notes: "段階的公開（ロールアウト率）の選択も可能",
  },
  {
    surface: "Play Console",
    keysOrCommand: "テスト トラックの作成",
    action: "内部・クローズド・オープンのテスト配布を設定する",
    notes: "テスターの招待方法はヘルプに記載",
  },
  {
    surface: "Play Console",
    keysOrCommand: "データ セーフティの申告",
    action: "収集・共有するデータの種類と目的を申告する",
    notes: "申告内容はストア掲載ページに表示される",
  },
  {
    surface: "Play Console",
    keysOrCommand: "ターゲット API の確認",
    action: "現在のターゲット API レベルと要件ページの期限を照合する",
    notes: "2026年8月31日以降、新規・更新は API 36 以上が必須",
  },
  {
    surface: "Play Console",
    keysOrCommand: "Android vitals の確認",
    action: "クラッシュや ANR などの品質指標を確認する",
    notes: "悪化した指標から優先的に対処する",
  },
  {
    surface: "Play Console ヘルプ",
    keysOrCommand: "サービス手数料の確認",
    action: "手数料率と対象プログラムを確認する",
    notes: "年間収益の最初の $1M までは 15%（公式ヘルプの概要表記）",
  },
  {
    surface: "AOSP",
    keysOrCommand: "セキュリティ ブリテンの確認",
    action: "最新の脆弱性修正情報と対象範囲を確認する",
    notes: "対応 OS・パッチレベルの判断に使う",
  },
  {
    surface: "Android Developers",
    keysOrCommand: "配布ダッシュボードの確認",
    action: "API レベル別の端末分布を確認する",
    notes: "ページに更新日（Last updated）が明記される",
  },
];

export const androidChecklists: ChecklistTemplate[] = [
  {
    id: "submit-checklist",
    title: "Google Play 公開前チェックリスト",
    filePath: "Google Play Console / Android Studio",
    description:
      "初めての公開や大きな機能追加の前に、提出物と要件の抜け漏れを確認するための汎用チェックリストです。",
    code: `［公開前チェック］
□ 開発者アカウントの登録が完了している
□ 署名済み Android App Bundle を用意済み
□ Play App Signing の登録状態を確認済み
□ ストア掲載情報（説明文・スクリーンショット・アイコン）を作成済み
□ 価格と配布地域を設定済み
□ データ セーフティ申告を入力済み（SDK 分を含む）
□ ターゲット API レベルが現在の要件を満たしている
□ テスト トラックで主要画面の動作確認済み`,
  },
  {
    id: "test-checklist",
    title: "テスト配布チェックリスト",
    filePath: "Google Play Console > テスト トラック",
    description:
      "テスト版をテスターに配る前に、配布設定とフィードバック導線を確認するためのチェックリストです。",
    code: `［テスト配布チェック］
□ 対象トラック（内部 / クローズド / オープン）を選択済み
□ テスターのリストまたはグループを作成済み
□ テスト用 AAB をアップロードし、配信状態を確認済み
□ テスト内容（確認してほしい観点）をテスター向けメモに記載
□ フィードバックの受け取り窓口を決めて周知
□ クラッシュ・vitals の確認担当と頻度を決定`,
  },
  {
    id: "data-safety-checklist",
    title: "データ セーフティ申告チェックリスト",
    filePath: "Google Play Console > データ セーフティ",
    description:
      "データ収集・共有の申告漏れを防ぐため、アプリ本体と組み込み SDK の両面から確認するチェックリストです。",
    code: `［データ セーフティ申告チェック］
□ 自アプリが収集・共有するデータの種類を洗い出し済み
□ 組み込み SDK（解析・広告・クラッシュ等）の分を確認済み
□ データごとに目的と必須かどうかを整理済み
□ 権限の使われ方と申告内容が一致している
□ プライバシーポリシーの記載と申告内容が一致`,
  },
  {
    id: "update-checklist",
    title: "アップデート提出チェックリスト",
    filePath: "Google Play Console > リリース",
    description:
      "公開済みアプリのアップデートを提出する際に、変更範囲とリリース方式を確認するチェックリストです。",
    code: `［アップデート提出チェック］
□ バージョンコードを上げた AAB を用意済み
□ リリースノート（更新内容）を記入済み
□ ターゲット API 要件など提出時点のポリシーを確認済み
□ テスト トラックで主要画面の動作確認済み
□ リリース方式（段階的公開 / 一括）を選択済み
□ 公開後の vitals・レビュー確認の担当を決定`,
  },
];

export const androidFaqs: FaqItem[] = [
  {
    id: "faq-need-account",
    category: "基本・登録",
    question: "Android アプリを Google Play で配布するには何が必要ですか？",
    answer:
      "Google Play Console の開発者アカウント登録が必要です。登録料は US$25 の一回限りです（公式ヘルプ表記）。登録後に Play Console でアプリを作成し、署名済み Android App Bundle のアップロード、ストア掲載情報の設定、データ セーフティ申告を経て公開します。",
  },
  {
    id: "faq-latest-android",
    category: "基本・登録",
    question: "最新の Android バージョンはどこで確認できますか？",
    answer:
      "Android Developers のバージョン一覧ページが公式の確認先です。本ページの確認時点（2026年12月3日）では、最新の正式版は Android 16（API 36）で、次期バージョン Android 17 のベータ版も提供されています。Android 17 の API レベルの数値は、確認した公式ページに明記がなかったため本ページでは記載していません。",
  },
  {
    id: "faq-studio-version",
    category: "基本・登録",
    question: "Android Studio の最新の安定版はどれですか？",
    answer:
      "公式リリースページでは、確認時点（2026年12月3日）の安定版は「Android Studio Rabbit 2」と表記されています。更新前にはリリースノートで新機能と既知の問題を確認してください。",
  },
  {
    id: "faq-service-fee",
    category: "基本・登録",
    question: "Google Play のサービス手数料はどれくらいですか？",
    answer:
      "公式ヘルプの概要では、年間収益の最初の $1M までは 15%、超過分は 30% です。自動更新サブスクリプションは収益額にかかわらず 15% です。地域や参加プログラムで扱いが異なるため、最新は公式ヘルプのサービス手数料ページで確認してください。",
  },
  {
    id: "faq-kotlin-or-java",
    category: "開発・配布",
    question: "開発言語は Kotlin と Java のどちらを使うべきですか？",
    answer:
      "Kotlin は Android 開発の公式言語として Google が案内しており、新規開発では Kotlin と Jetpack Compose の組み合わせが公式ガイドの中心になっています。言語の詳細は Kotlin 公式ドキュメント、Android での使い方は Android Developers の「Kotlin と Android」が参照先です。",
  },
  {
    id: "faq-target-api",
    category: "開発・配布",
    question: "ターゲット API レベルの要件とは何ですか？",
    answer:
      "Google Play に提出するアプリが満たすべき targetSdkVersion の要件です。公式ページでは、2026年8月31日以降、新規アプリとアップデートは Android 16（API 36）以上が必須、既存アプリは API 35 以上で新規ユーザーへの提供を継続できるとされています。対応が難しい場合は 2026年11月1日までの延長申請も案内されています。",
  },
  {
    id: "faq-aab",
    category: "開発・配布",
    question: "Android App Bundle（AAB）とは何ですか？",
    answer:
      "Google Play へのアップロード形式です。アップロードされたバンドルから、Google Play が端末ごとに最適化された APK を生成して配信します。生成と署名の流れは「アプリの公開」と「Android App Bundle」の公式ガイドにまとまっています。",
  },
  {
    id: "faq-test-tracks",
    category: "開発・配布",
    question: "公開前にテスト配布する方法はありますか？",
    answer:
      "Play Console のテスト トラックを使います。内部テスト（開発チーム内）、クローズド テスト（招待したテスター）、オープン テスト（Play 上で参加可能な大規模テスト）の 3 種類があり、段階的に広げてから本番へ昇格させる進め方が公式ヘルプで案内されています。",
  },
  {
    id: "faq-play-app-signing",
    category: "開発・配布",
    question: "Play App Signing とは何ですか？",
    answer:
      "アプリの最終的な署名鍵を Google が管理する仕組みです。開発者はアップロード鍵で署名した AAB を提出し、配布されるアプリへの署名は Google 側で行われます。アップロード鍵を紛失した場合は、リセットの申請手続きが公式ヘルプに案内されています。",
  },
  {
    id: "faq-data-safety",
    category: "審査・プライバシー",
    question: "データ セーフティとは何ですか？",
    answer:
      "Google Play のストア掲載ページに表示される、アプリのデータ収集・共有の要約表示とその申告のことです。収集・共有するデータの種類と目的を Play Console のフォームから申告します。組み込み SDK が扱う分も含めて申告する必要があります。",
  },
  {
    id: "faq-permissions",
    category: "審査・プライバシー",
    question: "権限（パーミッション）で気をつけることは何ですか？",
    answer:
      "公式ドキュメントでは、権限は機能に必要な最小限に絞り、ユーザーが目的を理解できるタイミングで実行時リクエストを行うことが基本とされています。通常権限と危険な権限では扱いが異なるため、対象の権限の分類を公式ドキュメントで確認してください。",
  },
  {
    id: "faq-vitals",
    category: "審査・プライバシー",
    question: "Android vitals とは何ですか？",
    answer:
      "アプリの安定性とパフォーマンスを測る品質指標の総称です。クラッシュや ANR などの指標が Play Console で可視化され、悪い挙動が続くとストアでの扱いに影響しうるため、公開後は定期的に確認し、悪化した指標から対処することが公式ページで案内されています。",
  },
];
