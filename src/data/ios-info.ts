// iOS情報局のコンテンツデータ
// 出どころ: Apple 公式ページ（いずれも 2026-12-03 に GET で最終遷移先 URL・
// HTTP 200・ページタイトルを実測確認済み）。
// - iOS 開発の入口: 「iOS - Apple Developer」https://developer.apple.com/ios/
// - Xcode: 「Xcode - Apple Developer」https://developer.apple.com/xcode/ ／
//   「Xcode | Apple Developer Documentation」https://developer.apple.com/documentation/xcode
// - Swift / SwiftUI: https://developer.apple.com/swift/ ／ https://developer.apple.com/documentation/swiftui
//   ドキュメント https://developer.apple.com/documentation/swift ・ /documentation/swiftui
// - Swift Playground: https://apps.apple.com/us/app/swift-playground/id908519492
// - メンバーシップと料金: 「Apple Developer Program」https://developer.apple.com/programs/
//   （年額 $99、Enterprise Program $299/年を同ページで確認）
// - Enterprise: https://developer.apple.com/programs/enterprise/
// - App Store / 配布: https://developer.apple.com/app-store/ ／ https://developer.apple.com/distribute/
// - App Review ガイドライン: https://developer.apple.com/app-store/review/guidelines/
// - App Store Connect: https://developer.apple.com/app-store-connect/ ／
//   ヘルプ https://developer.apple.com/help/app-store-connect/
// - TestFlight: https://developer.apple.com/testflight/
// - バージョン表: 「Apple security releases - Apple Support」https://support.apple.com/en-us/100100
//   （iOS 27.2.1 = 2026年11月9日・iPhone 11 以降、iOS 27.2 = 2026年10月26日、
//     iOS 26.7.3 = 2026年11月9日、iOS 18.7.12 = 2026年11月9日・iPhone XS/XS Max/XR 向け）
// - リリースノート: https://developer.apple.com/documentation/ios-ipados-release-notes
// - リリース一覧・ニュース: https://developer.apple.com/news/releases/ ／ https://developer.apple.com/news/
// - WWDC・動画: https://developer.apple.com/wwdc26/ ／ https://developer.apple.com/videos/
// - HIG: https://developer.apple.com/design/human-interface-guidelines/
// - プライバシー: https://developer.apple.com/app-store/user-privacy-and-data-use/ ／
//   https://developer.apple.com/documentation/bundleresources/privacy-manifest-files
// - Small Business Program（手数料 15%）: https://developer.apple.com/app-store/small-business-program/
// - Swift.org: https://www.swift.org/ ／ https://www.swift.org/getting-started/ ／ https://www.swift.org/packages/
// ※ 対象は Apple の iOS アプリ開発（Xcode / Swift / SwiftUI / App Store 配布）に限定しています。
// ※ 架空の社内制度・数値・事例は記載せず、公式仕様に基づく解説と汎用的な実務手順のみを掲載しています。
// ※ バージョン・料金は確認日時点の公式表記であり、最新は各公式ページで確認してください。

export type EntryPointId = "xcode" | "playgrounds" | "connect" | "testflight" | "program";

export interface IosEntryPoint {
  id: EntryPointId;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  highlights: string[];
  recommendedFor: string;
  docUrl: string;
}

export interface IosRelease {
  id: string;
  name: string;
  releaseDate: string;
  supportedDevices: string;
  note: string;
  docUrl: string;
}

export interface IosProgramPlan {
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

export interface IosFeature {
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
  { label: "iOS 開発者向け概要", href: "https://developer.apple.com/ios/" },
  { label: "Xcode", href: "https://developer.apple.com/xcode/" },
  { label: "Swift", href: "https://developer.apple.com/swift/" },
  { label: "SwiftUI", href: "https://developer.apple.com/documentation/swiftui" },
  { label: "App Store Connect", href: "https://developer.apple.com/app-store-connect/" },
  { label: "TestFlight", href: "https://developer.apple.com/testflight/" },
  { label: "アプリの配布（Distribute）", href: "https://developer.apple.com/distribute/" },
  { label: "App Review ガイドライン", href: "https://developer.apple.com/app-store/review/guidelines/" },
  { label: "Human Interface Guidelines", href: "https://developer.apple.com/design/human-interface-guidelines/" },
  { label: "iOS & iPadOS リリースノート", href: "https://developer.apple.com/documentation/ios-ipados-release-notes" },
  { label: "Apple セキュリティリリース", href: "https://support.apple.com/en-us/100100" },
  { label: "Apple Developer Program", href: "https://developer.apple.com/programs/" },
  { label: "開発者ニュース", href: "https://developer.apple.com/news/" },
  { label: "リリース一覧", href: "https://developer.apple.com/news/releases/" },
  { label: "WWDC26", href: "https://developer.apple.com/wwdc26/" },
  { label: "セッション動画", href: "https://developer.apple.com/videos/" },
  { label: "開発者フォーラム", href: "https://developer.apple.com/forums/" },
  { label: "Swift.org", href: "https://www.swift.org/" },
];

export const iosEntryPoints: IosEntryPoint[] = [
  {
    id: "xcode",
    name: "Xcode",
    badge: "統合開発環境",
    tagline: "iOS アプリ開発の中心になる Apple 純正 IDE",
    description:
      "Xcode は Apple プラットフォーム向けアプリを開発・テスト・配布するための統合開発環境です。iOS SDK が同梱され、コード編集、UI 設計、シミュレータでの動作確認、実機デバッグ、App Store Connect へのビルド送信までを 1 つのアプリで行えます。",
    highlights: [
      "Mac App Store および開発者向けページから入手できる",
      "iPhone / iPad のシミュレータで実機なしでも動作確認ができる",
      "アーカイブしたビルドを App Store Connect へ直接アップロードできる",
    ],
    recommendedFor: "すべての iOS アプリ開発の起点",
    docUrl: "https://developer.apple.com/xcode/",
  },
  {
    id: "playgrounds",
    name: "Swift Playground",
    badge: "学習・試作",
    tagline: "iPad と Mac で Swift を学び・試せる環境",
    description:
      "Swift Playground は、Swift のコードをその場で実行しながら学べる対話型の環境です。アプリプレイグラウンドの形で小さなアプリを組み立て、そのまま Xcode プロジェクトへ移して本格開発へ進むこともできます。",
    highlights: [
      "コードの実行結果を即座に確認しながら学習できる",
      "アプリプレイグラウンドで UI を含む小さなアプリを試作できる",
      "作成したプレイグラウンドは Xcode で開いて継続開発できる",
    ],
    recommendedFor: "Swift 入門、プロトタイピング、学習用途",
    docUrl: "https://apps.apple.com/us/app/swift-playground/id908519492",
  },
  {
    id: "connect",
    name: "App Store Connect",
    badge: "配布管理コンソール",
    tagline: "アプリの提出・販売・分析を管理する Web コンソール",
    description:
      "App Store Connect は、App Store で配布するアプリを管理するための公式 Web コンソールです。プロダクトページの作成、価格と販売地域の設定、審査への提出、売上とダウンロード数の確認、TestFlight の管理までをここで行います。",
    highlights: [
      "アプリ情報・価格・販売地域・リリース方式を設定できる",
      "審査への提出と審査状況の確認ができる",
      "売上・ダウンロード数などのレポートを確認できる",
    ],
    recommendedFor: "アプリの申請・公開・運用管理全般",
    docUrl: "https://developer.apple.com/app-store-connect/",
  },
  {
    id: "testflight",
    name: "TestFlight",
    badge: "ベータ配布",
    tagline: "公開前にテスターへベータ版を配る仕組み",
    description:
      "TestFlight は、App Store 公開前にベータ版アプリをテスターへ配布し、フィードバックを集めるための Apple の仕組みです。ビルドは App Store Connect にアップロードして管理し、テスターは TestFlight アプリからインストールします。",
    highlights: [
      "社内テスターと社外テスターに分けて配布できる",
      "外部テスター向けの配布はベータ版 App Review の対象になる",
      "テスターからのフィードバックやクラッシュ情報を収集できる",
    ],
    recommendedFor: "公開前の実機検証とフィードバック収集",
    docUrl: "https://developer.apple.com/testflight/",
  },
  {
    id: "program",
    name: "Apple Developer Program",
    badge: "メンバーシップ",
    tagline: "App Store 配布に必要な開発者メンバーシップの入口",
    description:
      "Apple Developer Program は、App Store でのアプリ配布に必要なメンバーシップです。登録すると App Store Connect の全機能、TestFlight、最新のベータ OS や開発ツールへのアクセスなどが利用できるようになります。登録や更新はこのポータルから行います。",
    highlights: [
      "年額 $99 のメンバーシップ（公式プログラムページ表記）",
      "個人・組織のどちらでも登録できる",
      "社内配布専用の Enterprise Program（$299/年）も別途用意されている",
    ],
    recommendedFor: "App Store でアプリを公開するすべての開発者・組織",
    docUrl: "https://developer.apple.com/programs/",
  },
];

export const iosReleases: IosRelease[] = [
  {
    id: "ios-27-2-1",
    name: "iOS 27.2.1 / iPadOS 27.2.1",
    releaseDate: "2026年11月9日",
    supportedDevices: "iPhone 11 以降（iPad は Pro 12.9 インチ第 4 世代・Pro 11 インチ第 2 世代・Air 第 4 世代・無印第 9 世代・mini 第 6 世代以降）",
    note: "セキュリティリリースページ掲載の最新リリース",
    docUrl: "https://support.apple.com/en-us/100100",
  },
  {
    id: "ios-27-2",
    name: "iOS 27.2 / iPadOS 27.2",
    releaseDate: "2026年10月26日",
    supportedDevices: "iPhone 11 以降（iPad は Pro 12.9 インチ第 4 世代・Pro 11 インチ第 2 世代・Air 第 4 世代・無印第 9 世代・mini 第 6 世代以降）",
    note: "iOS 27 系の機能リリース",
    docUrl: "https://support.apple.com/en-us/100100",
  },
  {
    id: "ios-26-7-3",
    name: "iOS 26.7.3 / iPadOS 26.7.3",
    releaseDate: "2026年11月9日",
    supportedDevices: "iPhone 11 以降（iPad は Pro 12.9 インチ第 3 世代・Pro 11 インチ第 1 世代・Air 第 3 世代・無印第 8 世代・mini 第 5 世代以降）",
    note: "iOS 26 系向けのセキュリティリリース（対象 iPad が 27 系より広い）",
    docUrl: "https://support.apple.com/en-us/100100",
  },
  {
    id: "ios-18-7-12",
    name: "iOS 18.7.12 / iPadOS 18.7.12",
    releaseDate: "2026年11月9日",
    supportedDevices: "iPhone XS / XS Max / XR、iPad（第 7 世代）",
    note: "旧機種向けのセキュリティリリース",
    docUrl: "https://support.apple.com/en-us/100100",
  },
];

export const iosProgramPlans: IosProgramPlan[] = [
  {
    id: "free-development",
    name: "無料の開発開始",
    price: "無料",
    audience: "どなたでも",
    highlights: [
      "Xcode を無料でダウンロードして開発を始められる",
      "開発者アカウントの作成は無料（公式プログラムページ）",
      "App Store への配布には有料メンバーシップが必要",
    ],
    docUrl: "https://developer.apple.com/programs/",
  },
  {
    id: "developer-program",
    name: "Apple Developer Program",
    price: "$99 / 年",
    audience: "個人・組織",
    highlights: [
      "App Store でのアプリ配布が可能になる",
      "TestFlight によるベータ配布と App Store Connect の全機能が使える",
      "最新のベータ OS・開発ツールへのアクセスが含まれる",
    ],
    docUrl: "https://developer.apple.com/programs/",
  },
  {
    id: "enterprise-program",
    name: "Apple Developer Enterprise Program",
    price: "$299 / 年",
    audience: "組織（社内配布）",
    highlights: [
      "従業員向けの社内専用アプリを App Store を介さず私的に配布できる",
      "対象は要件を満たす組織のみ（条件は公式ページで確認）",
    ],
    docUrl: "https://developer.apple.com/programs/enterprise/",
  },
  {
    id: "small-business-program",
    name: "App Store Small Business Program",
    price: "手数料 15%",
    audience: "小規模事業者",
    highlights: [
      "有料アプリと Apple In-App Purchase の手数料率が 15% に軽減される",
      "参加条件・対象範囲は公式ページで確認する",
    ],
    docUrl: "https://developer.apple.com/app-store/small-business-program/",
  },
];

export const distributionComparison: DistributionRow[] = [
  {
    surface: "App Store 公開",
    entryPoint: "App Store Connect",
    scope: "App Store の全ユーザー",
    bestUseCase: "一般公開・販売",
  },
  {
    surface: "TestFlight ベータ",
    entryPoint: "App Store Connect / TestFlight",
    scope: "招待したテスター（内部・外部）",
    bestUseCase: "公開前の検証とフィードバック収集",
  },
  {
    surface: "社内配布（Enterprise）",
    entryPoint: "自社の配布基盤",
    scope: "自組織の従業員",
    bestUseCase: "社内専用アプリの配布",
  },
  {
    surface: "カスタムアプリ配布",
    entryPoint: "Apple Business Manager / App Store Connect",
    scope: "指定した特定の組織",
    bestUseCase: "取引先・教育機関などへの限定配布",
  },
  {
    surface: "開発ビルド",
    entryPoint: "Xcode",
    scope: "開発用に用意した自分のデバイス",
    bestUseCase: "開発中の動作確認・デバッグ",
  },
];

export const iosFeatures: IosFeature[] = [
  {
    id: "xcode-docs",
    category: "導入・開発環境",
    name: "Xcode ドキュメント",
    summary:
      "Xcode の公式ドキュメントの入口です。プロジェクトの作成から、ビルド設定、デバッグ、プロファイリング、アーカイブと配布まで、開発の各工程のリファレンスが体系化されています。",
    details: [
      "プロジェクトとターゲットの設定、ビルドスキームの管理方法を解説",
      "デバッガと Instruments による性能計測の手順を収録",
      "アーカイブと App Store Connect への送信手順まで一貫して参照できる",
    ],
    practicalTip:
      "困ったときはまず Xcode ドキュメントの該当工程ページを開き、手順の前提（署名・ターゲット設定）から順に確認すると切り分けが速くなります。",
    docUrl: "https://developer.apple.com/documentation/xcode",
  },
  {
    id: "swift-language",
    category: "導入・開発環境",
    name: "Swift 言語リファレンス",
    summary:
      "プログラミング言語 Swift の公式ドキュメントです。言語仕様、標準ライブラリ、メモリ管理（ARC）や並行処理（Concurrency）など、iOS アプリ開発の土台になる知識を参照できます。",
    details: [
      "言語ガイドとリファレンスで構文・型システムを体系的に確認できる",
      "標準ライブラリのコレクションや文字列処理などの API を収録",
      "構造化並行処理やアクターなどモダンな並行処理の解説がある",
    ],
    practicalTip:
      "SwiftUI の書き方で迷ったら、ビュー定義の前に Swift 側の型やプロパティラッパの前提を言語リファレンスで確認すると理解が早まります。",
    docUrl: "https://developer.apple.com/documentation/swift",
  },
  {
    id: "swift-org",
    category: "導入・開発環境",
    name: "Swift.org（オープンソース）",
    summary:
      "Swift はオープンソースプロジェクトとして開発されており、その公式サイトが Swift.org です。言語の進化提案（Swift Evolution）、ブログ、コミュニティ、ダウンロードへの入口がまとまっています。",
    details: [
      "言語の進化提案とその採択状況を確認できる",
      "公式ブログで言語・ツールの最新動向を追える",
      "入門ガイド（Getting Started）から学習を始められる",
    ],
    practicalTip:
      "新しい言語機能がいつから使えるかは、Swift.org の進化提案と Xcode 付属コンパイラのバージョン対応をあわせて確認します。",
    docUrl: "https://www.swift.org/",
  },
  {
    id: "swift-packages",
    category: "導入・開発環境",
    name: "Swift パッケージ",
    summary:
      "Swift Package Manager で利用できるライブラリの公式ポータルです。再利用可能なパッケージを探したり、自分のライブラリをパッケージとして公開したりする際の入口になります。",
    details: [
      "目的別のパッケージを検索して導入候補を比較できる",
      "パッケージの作成・公開に関する公式情報への入口がある",
      "Xcode から直接パッケージ依存を追加する運用と組み合わせられる",
    ],
    practicalTip:
      "外部ライブラリを入れる前に、保守状況とライセンス、対応プラットフォームをパッケージのページで確認してから依存に追加します。",
    docUrl: "https://www.swift.org/packages/",
  },
  {
    id: "release-notes",
    category: "導入・開発環境",
    name: "iOS & iPadOS リリースノート",
    summary:
      "iOS / iPadOS の各バージョンの公式リリースノートです。新 API、非推奨化、既知の問題と回避策がバージョンごとに整理されており、対応 OS の判断材料になります。",
    details: [
      "バージョンごとの新機能・変更点・非推奨項目を確認できる",
      "既知の問題（Known Issues）と回避策が明記される",
      "セキュリティ内容の詳細は Apple セキュリティリリースページとあわせて確認する",
    ],
    practicalTip:
      "新しい iOS が出たら、自アプリで使う API の非推奨と既知の問題を先に読み、影響範囲を洗い出してから対応計画を立てます。",
    docUrl: "https://developer.apple.com/documentation/ios-ipados-release-notes",
  },
  {
    id: "swiftui",
    category: "フレームワーク・機能連携",
    name: "SwiftUI",
    summary:
      "宣言的 UI フレームワーク SwiftUI の公式ドキュメントです。ビューとレイアウト、状態管理、ナビゲーション、アニメーションなど、モダンな iOS UI 構築のリファレンスが揃っています。",
    details: [
      "宣言的なビュー記述と状態駆動の更新モデルを解説",
      "リスト・グリッド・ナビゲーションなどの標準コンポーネントを収録",
      "UIKit との相互運用（表現・埋め込み）の方法も案内される",
    ],
    practicalTip:
      "画面単位では SwiftUI を基本にし、細かな制御が必要な部分だけ UIKit ラッパを検討すると、保守しやすい構成になります。",
    docUrl: "https://developer.apple.com/documentation/swiftui",
  },
  {
    id: "uikit",
    category: "フレームワーク・機能連携",
    name: "UIKit",
    summary:
      "iOS の伝統的な UI フレームワーク UIKit の公式ドキュメントです。ビューコントローラ、テーブル・コレクションビュー、イベント処理など、既存アプリの保守や細かな UI 制御で参照します。",
    details: [
      "ビュー階層とレスポンダチェーンなど iOS UI の基礎概念を収録",
      "画面遷移とライフサイクル管理のリファレンスが揃う",
      "SwiftUI と併用する際の橋渡し方法も解説される",
    ],
    practicalTip:
      "既存の UIKit 画面は無理に置き換えず、新規画面から SwiftUI を採用する段階移行が現実的です。",
    docUrl: "https://developer.apple.com/documentation/uikit",
  },
  {
    id: "swiftdata",
    category: "フレームワーク・機能連携",
    name: "SwiftData",
    summary:
      "Swift ネイティブな永続化フレームワーク SwiftData の公式ドキュメントです。モデル定義、クエリ、保存先の構成など、アプリ内データの永続化を宣言的に扱う方法を解説しています。",
    details: [
      "モデルクラスへのマクロ付与によるスキーマ定義を解説",
      "クエリとフェッチ、リレーションシップの扱いを収録",
      "SwiftUI と組み合わせたデータ表示の更新方法が案内される",
    ],
    practicalTip:
      "新規アプリのローカル保存は SwiftData を第一候補にし、既存の Core Data 資産がある場合は移行コストと分けて検討します。",
    docUrl: "https://developer.apple.com/documentation/swiftdata",
  },
  {
    id: "combine",
    category: "フレームワーク・機能連携",
    name: "Combine",
    summary:
      "非同期イベント処理のためのフレームワーク Combine の公式ドキュメントです。パブリッシャとサブスクライバによる宣言的なデータフローで、通知・ネットワーク・UI イベントを一元的に扱えます。",
    details: [
      "Publisher / Subscriber の基本モデルと主なオペレータを収録",
      "タイマーや通知、ネットワーク応答をストリームとして扱える",
      "SwiftUI の状態更新と組み合わせる使い方も解説される",
    ],
    practicalTip:
      "単発の非同期処理は Swift Concurrency、継続的なイベントストリームは Combine と使い分けると設計が素直になります。",
    docUrl: "https://developer.apple.com/documentation/combine",
  },
  {
    id: "widgetkit",
    category: "フレームワーク・機能連携",
    name: "WidgetKit",
    summary:
      "ホーム画面やロック画面に置くウィジェットを作るための WidgetKit の公式ドキュメントです。タイムライン駆動の更新モデルや、ウィジェットギャラリーへの表示方法を解説しています。",
    details: [
      "タイムラインに基づくウィジェットの更新モデルを解説",
      "サイズ違い・種類違いのウィジェット構成方法を収録",
      "アプリ本体とのデータ共有の考え方が案内される",
    ],
    practicalTip:
      "ウィジェットは「アプリを開かずに済む情報」に絞ると利用されやすく、更新頻度とバッテリー影響のバランスも取りやすくなります。",
    docUrl: "https://developer.apple.com/documentation/widgetkit",
  },
  {
    id: "app-intents",
    category: "フレームワーク・機能連携",
    name: "App Intents",
    summary:
      "アプリの機能を Siri やショートカット、Spotlight などシステム側から呼び出せるようにする App Intents の公式ドキュメントです。インテントの定義とパラメータ解決の方法を解説しています。",
    details: [
      "アプリのアクションをインテントとして公開する方法を解説",
      "ショートカットアプリや音声操作との連携方法を収録",
      "エンティティ（対象データ）の表現方法が案内される",
    ],
    practicalTip:
      "利用頻度の高い操作からインテント化すると、音声や自動化経由の利用が増え、アプリの露出も広がります。",
    docUrl: "https://developer.apple.com/documentation/appintents",
  },
  {
    id: "storekit",
    category: "フレームワーク・機能連携",
    name: "StoreKit",
    summary:
      "アプリ内課金とサブスクリプションを実装するための StoreKit の公式ドキュメントです。商品情報の取得、購入処理、レシート検証、サブスクリプション管理のリファレンスが揃っています。",
    details: [
      "消耗型・非消耗型・自動更新サブスクリプションなどの商品種別を解説",
      "購入フローの実装とトランザクションの検証方法を収録",
      "テスト環境（Xcode とサンドボックス）での検証方法が案内される",
    ],
    practicalTip:
      "課金まわりは審査ガイドラインの該当節とあわせて確認し、価格設定は App Store Connect 側の設定と突き合わせてから提出します。",
    docUrl: "https://developer.apple.com/documentation/storekit",
  },
  {
    id: "cloudkit",
    category: "フレームワーク・機能連携",
    name: "CloudKit",
    summary:
      "iCloud を使ったデータ保存と同期のための CloudKit の公式ドキュメントです。パブリック・プライベートデータベースの使い分けや、レコードの保存・取得・購読を解説しています。",
    details: [
      "コンテナとデータベース（パブリック／プライベート）のモデルを解説",
      "レコードの保存・取得・変更通知（サブスクリプション）を収録",
      "容量とリクエストの制限に関する情報が案内される",
    ],
    practicalTip:
      "端末間同期だけが目的なら CloudKit のプライベートデータベースから始めると、独自サーバーの運用を避けられます。",
    docUrl: "https://developer.apple.com/documentation/cloudkit",
  },
  {
    id: "coreml",
    category: "フレームワーク・機能連携",
    name: "Core ML",
    summary:
      "機械学習モデルをアプリに組み込むための Core ML の公式ドキュメントです。モデルの変換・読み込み・推論の実行方法と、デバイス上推論の最適化について解説しています。",
    details: [
      "学習済みモデルを Core ML 形式で取り込む手順を解説",
      "推論の実行と入出力の扱い方を収録",
      "Vision など関連フレームワークとの組み合わせが案内される",
    ],
    practicalTip:
      "オンデバイス推論は通信不要でプライバシー面でも有利です。モデルサイズと推論速度を実機で測ってから採用を決めます。",
    docUrl: "https://developer.apple.com/documentation/coreml",
  },
  {
    id: "arkit",
    category: "フレームワーク・機能連携",
    name: "ARKit",
    summary:
      "拡張現実（AR）体験を作るための ARKit の公式ドキュメントです。カメラとモーションセンサによる空間認識、平面検出、オブジェクト配置などの基本要素を解説しています。",
    details: [
      "セッション管理と空間トラッキングの基本モデルを解説",
      "平面・画像・物体の検出機能を収録",
      "RealityKit など描画側フレームワークとの役割分担が案内される",
    ],
    practicalTip:
      "AR は対応機種と利用環境（明るさ・スペース）で体験が変わるため、実機での検証計画を先に用意します。",
    docUrl: "https://developer.apple.com/documentation/arkit",
  },
  {
    id: "metal",
    category: "フレームワーク・機能連携",
    name: "Metal",
    summary:
      "GPU を直接活用するためのグラフィックス・計算フレームワーク Metal の公式ドキュメントです。描画パイプライン、シェーダ、コンピュート処理のリファレンスが揃っています。",
    details: [
      "コマンドバッファとレンダーパイプラインの基本モデルを解説",
      "シェーダ言語（MSL）のリファレンスを収録",
      "GPU コンピュートによる並列計算の方法が案内される",
    ],
    practicalTip:
      "通常の UI 描画では Metal を直接触る必要はなく、ゲームや映像処理など GPU 性能が要る領域に限定して採用します。",
    docUrl: "https://developer.apple.com/documentation/metal",
  },
  {
    id: "signing-capabilities",
    category: "配布・審査・運用",
    name: "署名とケイパビリティ",
    shortcutOrSyntax: "Xcode > Signing & Capabilities",
    summary:
      "アプリのコード署名とケイパビリティ（機能の有効化）に関する公式ドキュメントです。証明書とプロビジョニングの仕組み、Xcode の自動署名管理、機能追加時の設定手順を解説しています。",
    details: [
      "開発用・配布用の署名証明書とプロビジョニングプロファイルの関係を解説",
      "Xcode の自動管理（Automatically manage signing）の動作を収録",
      "プッシュ通知や App Groups など機能ごとの有効化手順が案内される",
    ],
    practicalTip:
      "署名エラーは「証明書・ID・プロファイル」の三点セットの不整合が大半です。自動管理に任せる範囲と手動で固定する範囲を決めておくと混乱しません。",
    docUrl: "https://developer.apple.com/documentation/xcode/adding-capabilities-to-your-app",
  },
  {
    id: "preparing-distribution",
    category: "配布・審査・運用",
    name: "配布前の準備",
    summary:
      "アプリを配布可能な状態にするための公式手順ドキュメントです。アーカイブの作成、配布方法の選択、検証（バリデーション）など、提出直前までの工程を順に確認できます。",
    details: [
      "リリース用アーカイブの作成手順を解説",
      "配布方法（App Store / TestFlight / 社内など）の選択肢を収録",
      "アップロード前の検証で見つかる代表的な問題への対処が案内される",
    ],
    practicalTip:
      "初回提出の前にこの手順を通読しておくと、証明書や構成の不足による差し戻しを減らせます。",
    docUrl: "https://developer.apple.com/documentation/xcode/preparing-your-app-for-distribution",
  },
  {
    id: "distributing-beta-releases",
    category: "配布・審査・運用",
    name: "ベータテストとリリースの配布",
    summary:
      "ビルドをベータテストと正式リリースに配るための公式ドキュメントです。TestFlight へのビルド提供から、App Store 公開までの配布フローを解説しています。",
    details: [
      "TestFlight 向けビルドのアップロードとテスター割り当てを解説",
      "内部テスターと外部テスターの配布方法の違いを収録",
      "正式リリースへの切り替え手順が案内される",
    ],
    practicalTip:
      "外部テスター配布はベータ版 App Review の対象です。審査に必要なテストアカウント情報などを先に用意しておきます。",
    docUrl: "https://developer.apple.com/documentation/xcode/distributing-your-app-for-beta-testing-and-releases",
  },
  {
    id: "review-guidelines",
    category: "配布・審査・運用",
    name: "App Review ガイドライン",
    summary:
      "App Store 審査の公式ガイドラインです。安全性、性能、ビジネス、デザイン、法務の観点から、アプリが満たすべき要件と禁止事項が公開されています。提出前の必須確認資料です。",
    details: [
      "審査観点がカテゴリ別に整理され、該当節を引いて確認できる",
      "アプリ内課金やユーザーデータの扱いなど論点別の要件を収録",
      "改定は開発者ニュース等でも告知されるため定期的な確認が必要",
    ],
    practicalTip:
      "機能追加の設計時点で該当節を確認しておくと、提出直前の手戻りを防げます。特に課金とプライバシーの節は毎回読み返します。",
    docUrl: "https://developer.apple.com/app-store/review/guidelines/",
  },
  {
    id: "app-store-connect-help",
    category: "配布・審査・運用",
    name: "App Store Connect ヘルプ",
    summary:
      "App Store Connect の操作に関する公式ヘルプです。アプリの登録、価格設定、審査提出、段階的リリース、レポートの見方など、コンソール操作の手順が項目別にまとまっています。",
    details: [
      "アプリ情報・価格・販売地域などの設定手順を項目別に収録",
      "審査提出とリリース管理（段階的リリース含む）の操作を解説",
      "売上・支払い・分析レポートの見方が案内される",
    ],
    practicalTip:
      "コンソールの画面で迷ったら、ヘルプの該当項目を先に開くのが近道です。手順の前提（役割・権限）もここで確認できます。",
    docUrl: "https://developer.apple.com/help/app-store-connect/",
  },
  {
    id: "app-store-connect-api",
    category: "配布・審査・運用",
    name: "App Store Connect API",
    summary:
      "App Store Connect の操作を自動化するための公式 REST API ドキュメントです。ビルドの管理、メタデータの更新、TestFlight の操作などをプログラムから扱う方法を解説しています。",
    details: [
      "API キーの発行と認証（JWT）の方法を解説",
      "アプリ・ビルド・審査提出などのリソース操作を収録",
      "継続的インテグレーション（CI）への組み込みが案内される",
    ],
    practicalTip:
      "提出作業を CI に組み込む場合は、まず API でビルドのアップロード状態を確認するところから自動化すると安全です。",
    docUrl: "https://developer.apple.com/documentation/appstoreconnectapi",
  },
  {
    id: "human-interface-guidelines",
    category: "設計・プライバシー・セキュリティ",
    name: "Human Interface Guidelines",
    summary:
      "Apple プラットフォームの設計指針 Human Interface Guidelines（HIG）です。レイアウト、ナビゲーション、タイポグラフィ、アクセシビリティなど、プラットフォームに調和した UI 設計の原則が公開されています。",
    details: [
      "プラットフォーム共通の設計原則とパターンを収録",
      "コンポーネントごとの使い方と避けるべき例が示される",
      "アクセシビリティやダークモードなど配慮事項も扱う",
    ],
    practicalTip:
      "独自 UI を作る前に HIG の該当パターンを確認すると、審査のデザイン観点でもプラットフォーム標準に沿いやすくなります。",
    docUrl: "https://developer.apple.com/design/human-interface-guidelines/",
  },
  {
    id: "privacy-manifest",
    category: "設計・プライバシー・セキュリティ",
    name: "プライバシーマニフェスト",
    summary:
      "アプリとサードパーティ SDK のプライバシー実践を記述するプライバシーマニフェストファイルに関する公式ドキュメントです。収集データの申告や、必須理由 API（Required Reason API）の宣言方法を解説しています。",
    details: [
      "マニフェストに記録するデータ収集の申告項目を解説",
      "必須理由 API の対象カテゴリと承認済み理由の宣言方法を収録",
      "サードパーティ SDK 側のマニフェストとの関係が案内される",
    ],
    practicalTip:
      "利用中の SDK がマニフェストと署名の対象かどうかを一覧で確認し、更新に合わせて自アプリ側の申告も見直します。",
    docUrl: "https://developer.apple.com/documentation/bundleresources/privacy-manifest-files",
  },
  {
    id: "privacy-labels",
    category: "設計・プライバシー・セキュリティ",
    name: "ユーザープライバシーとデータ利用（プライバシーラベル）",
    summary:
      "App Store のプロダクトページに表示されるプライバシー情報（いわゆる栄養ラベル）に関する公式ページです。収集するデータの種類と用途を App Store Connect で申告する要件が説明されています。",
    details: [
      "申告対象になるデータの種類と用途の分類を解説",
      "トラッキングの定義と申告時の判断基準を収録",
      "サードパーティ SDK 分を含む申告の考え方が案内される",
    ],
    practicalTip:
      "実際に収集しているデータと申告内容のズレは審査・信頼の両面で問題になります。解析 SDK の追加時は申告もセットで更新します。",
    docUrl: "https://developer.apple.com/app-store/user-privacy-and-data-use/",
  },
  {
    id: "security-docs",
    category: "設計・プライバシー・セキュリティ",
    name: "セキュリティ ドキュメント",
    summary:
      "Apple プラットフォームのセキュリティに関する公式ドキュメントの入口です。コード署名、キーチェーン、データ保護、暗号化フレームワークなど、アプリ実装で使うセキュリティ機能のリファレンスがまとまっています。",
    details: [
      "キーチェーンによる資格情報の安全な保存方法を解説",
      "データ保護クラスとファイル暗号化の扱いを収録",
      "証明書と信頼評価など通信まわりの基礎が案内される",
    ],
    practicalTip:
      "認証トークンなどの機密情報は平文保存せず、キーチェーンを使うのが前提です。保存先の選定時にこのドキュメントを確認します。",
    docUrl: "https://developer.apple.com/documentation/security",
  },
];

export const practicalExamples: PracticalExample[] = [
  {
    id: "first-release",
    category: "申請・公開",
    title: "初めてのアプリを App Store に公開する",
    scene: "開発が終わった最初のアプリを、メンバーシップ登録から審査提出・公開まで一通り進める場面です。",
    usedFeatures: ["Apple Developer Program", "App Store Connect", "署名とケイパビリティ", "App Review ガイドライン"],
    prompt:
      "入口: Apple Developer Program に登録 → App Store Connect でアプリを新規作成 → Xcode でアーカイブしてアップロード → プロダクトページを作成して審査へ提出",
    workflowSteps: [
      "Apple Developer Program に登録し、メンバーシップを有効化する",
      "Xcode の署名設定（自動管理）を確認し、アーカイブを作成する",
      "App Store Connect にビルドをアップロードし、対象ビルドを選択する",
      "プロダクトページ（説明文・スクリーンショット・価格・販売地域）を設定する",
      "プライバシー申告を入力し、審査へ提出する",
    ],
    checkPoints: [
      "App Review ガイドラインの該当節（課金・プライバシー等）を提出前に確認したか",
      "テスト用アカウント情報など、審査側が動作確認に必要な情報を添付したか",
    ],
  },
  {
    id: "testflight-beta",
    category: "テスト・配布",
    title: "TestFlight でベータテストを行う",
    scene: "公開前のアプリを社内外のテスターに配り、実機での動作と使い勝手を確認する場面です。",
    usedFeatures: ["TestFlight", "ベータテストとリリースの配布", "App Store Connect"],
    prompt:
      "入口: Xcode でアーカイブ → App Store Connect の TestFlight タブでビルドを選択 → テスターグループを作成して配布",
    workflowSteps: [
      "ベータ版のビルドを App Store Connect にアップロードする",
      "内部テスター用グループと外部テスター用グループを分けて作る",
      "外部テスター向けはベータ版 App Review に必要な情報を用意する",
      "テスターへ招待を送り、フィードバックの受け取り方を決める",
      "クラッシュ情報とフィードバックを見て修正ビルドを差し替える",
    ],
    checkPoints: [
      "外部テスター配布がベータ版 App Review の対象であることを踏まえたか",
      "フィードバックの収集窓口と対応方針をテスターに伝えたか",
    ],
  },
  {
    id: "update-release",
    category: "運用・更新",
    title: "アップデート版を提出・リリースする",
    scene: "公開済みアプリの機能追加や不具合修正を、新しいバージョンとして提出する場面です。",
    usedFeatures: ["App Store Connect ヘルプ", "配布前の準備", "段階的リリース"],
    prompt:
      "入口: App Store Connect で新バージョンを作成 → 新ビルドをアップロードして紐付け → 更新内容を記入して審査へ提出 → リリース方式を選択",
    workflowSteps: [
      "新バージョンのページを作成し、更新内容（リリースノート）を記入する",
      "修正済みビルドをアップロードし、バージョンに紐付ける",
      "審査へ提出し、承認後に手動・自動・段階的リリースから方式を選ぶ",
      "公開後はクラッシュやレビューの状況を確認する",
    ],
    checkPoints: [
      "対応 OS の変更がある場合、対象機種への影響を確認したか",
      "段階的リリースを使う場合、問題発生時の一時停止手順を把握したか",
    ],
  },
  {
    id: "review-prep",
    category: "審査・プライバシー",
    title: "申請前に App Review ガイドラインを確認する",
    scene: "新機能（課金・ログイン・ユーザー投稿など）を入れたアプリを提出する前に、審査観点を先回りで確認する場面です。",
    usedFeatures: ["App Review ガイドライン", "StoreKit", "ユーザープライバシーとデータ利用"],
    prompt:
      "入口: App Review ガイドラインを開き、追加した機能に関係する節（ビジネス=課金、安全=ユーザーコンテンツ、法務=プライバシー）を引く",
    workflowSteps: [
      "追加機能に関係するガイドラインの節を特定する",
      "アカウント削除やサインインなど、該当する要件を実装と照合する",
      "課金がある場合は価格・復元・解約導線を確認する",
      "不足があれば提出前に実装か申請情報へ反映する",
    ],
    checkPoints: [
      "ガイドラインは改定されるため、過去の記憶ではなく最新版で確認したか",
      "審査メモに、機能の場所や確認手順を具体的に書いたか",
    ],
  },
  {
    id: "privacy-labels",
    category: "審査・プライバシー",
    title: "プライバシー情報（データ収集の申告）を登録する",
    scene: "解析や広告などの SDK を含むアプリについて、App Store に表示されるプライバシー情報を正確に申告する場面です。",
    usedFeatures: ["ユーザープライバシーとデータ利用", "プライバシーマニフェスト", "App Store Connect"],
    prompt:
      "入口: アプリと組み込み SDK のデータ収集を棚卸し → App Store Connect の「アプリのプライバシー」から種類と用途を申告",
    workflowSteps: [
      "自アプリとサードパーティ SDK が収集するデータを洗い出す",
      "データの種類ごとに、用途とユーザーへの紐付け・トラッキングの有無を整理する",
      "App Store Connect のプライバシー申告に入力する",
      "プライバシーポリシーの記載と申告内容を突き合わせる",
    ],
    checkPoints: [
      "SDK 側の収集分を含め、申告漏れがないか確認したか",
      "プライバシーマニフェスト側の申告と矛盾していないか",
    ],
  },
  {
    id: "os-followup",
    category: "運用・更新",
    title: "新しい iOS リリースに追随する",
    scene: "新しい iOS の提供が始まったときに、自アプリの動作確認と対応要否を判断する場面です。",
    usedFeatures: ["iOS & iPadOS リリースノート", "Apple セキュリティリリース", "開発者ニュース"],
    prompt:
      "入口: リリースノートで自アプリ使用 API の変更・非推奨を確認 → セキュリティリリースで対象機種を確認 → 実機とシミュレータで動作確認",
    workflowSteps: [
      "リリースノートで新機能・変更点・既知の問題を確認する",
      "自アプリで使う API の非推奨や挙動変更がないか照合する",
      "新しい iOS を入れた実機とシミュレータで主要画面を確認する",
      "問題があれば修正版の提出計画に組み込む",
    ],
    checkPoints: [
      "セキュリティリリースページで対象機種（サポート範囲）を確認したか",
      "ベータ期間中の問題は正式版までに解消されるかを含め、対応優先度を付けたか",
    ],
  },
];

export const iosProcedures: ProcedureItem[] = [
  {
    surface: "Developer Program ポータル",
    keysOrCommand: "メンバーシップ登録",
    action: "App Store での配布に必要な登録を行う",
    notes: "年額 $99（公式プログラムページ表記）",
  },
  {
    surface: "Xcode",
    keysOrCommand: "署名の自動管理",
    action: "証明書とプロビジョニングを Xcode に管理させる",
    notes: "手動管理への切り替えも可能",
  },
  {
    surface: "Account（開発者ポータル）",
    keysOrCommand: "App ID・ケイパビリティ登録",
    action: "アプリ識別子の登録と機能の有効化を行う",
    notes: "プッシュ通知など機能ごとに設定する",
  },
  {
    surface: "App Store Connect",
    keysOrCommand: "プロダクトページ作成",
    action: "説明文・スクリーンショット・価格・販売地域を設定する",
    notes: "提出前にプレビューで表示を確認する",
  },
  {
    surface: "Xcode（Organizer）",
    keysOrCommand: "ビルドのアップロード",
    action: "アーカイブしたビルドを App Store Connect へ送信する",
    notes: "送信前の検証（Validate）も実行できる",
  },
  {
    surface: "App Store Connect",
    keysOrCommand: "審査へ提出",
    action: "ビルドとメタデータを選んで審査に提出する",
    notes: "審査メモに確認手順やテスト情報を添える",
  },
  {
    surface: "App Store Connect",
    keysOrCommand: "プライバシー情報の申告",
    action: "収集するデータの種類と用途を申告する",
    notes: "申告内容はプロダクトページに表示される",
  },
  {
    surface: "App Store Connect",
    keysOrCommand: "TestFlight 外部テスト",
    action: "外部テスター向けにベータ版を配布する",
    notes: "ベータ版 App Review の対象になる",
  },
  {
    surface: "App Store Connect",
    keysOrCommand: "段階的リリース",
    action: "アップデートを数日かけて段階的に公開する",
    notes: "問題があれば一時停止して様子を見られる",
  },
  {
    surface: "App Store Connect",
    keysOrCommand: "価格と販売地域の設定",
    action: "価格ポイントと提供する国・地域を選択する",
    notes: "価格は用意された価格帯から選ぶ形式",
  },
  {
    surface: "開発者ニュース",
    keysOrCommand: "リリース情報の確認",
    action: "OS・Xcode の最新リリースと提出要件の変更を追う",
    notes: "重要な変更はニュースとメールで告知される",
  },
  {
    surface: "Apple セキュリティリリース",
    keysOrCommand: "対応 OS・機種の確認",
    action: "各 OS の最新セキュリティリリースと対象機種を確認する",
    notes: "サポート範囲の見直しに使う",
  },
];

export const iosChecklists: ChecklistTemplate[] = [
  {
    id: "submit-checklist",
    title: "App Store 申請前チェックリスト",
    filePath: "App Store Connect / Xcode",
    description:
      "初めての申請や大きな機能追加の前に、提出物と要件の抜け漏れを確認するための汎用チェックリストです。",
    code: `［申請前チェック］
□ Developer Program のメンバーシップが有効
□ 署名（証明書・プロビジョニング）が自動管理で正常
□ アーカイブ済みビルドを App Store Connect にアップロード済み
□ プロダクトページ（説明文・スクリーンショット・キーワード）を作成済み
□ 価格と販売地域を設定済み
□ プライバシー情報を申告済み（SDK 分を含む）
□ App Review ガイドラインの該当節を確認済み
□ 審査用テストアカウント・確認手順を審査メモに記載済み`,
  },
  {
    id: "testflight-checklist",
    title: "TestFlight 配布チェックリスト",
    filePath: "App Store Connect > TestFlight",
    description:
      "ベータ版をテスターに配る前に、配布設定とフィードバック導線を確認するためのチェックリストです。",
    code: `［TestFlight 配布チェック］
□ ベータ版ビルドをアップロードし、処理完了を確認
□ 内部テスターと外部テスターのグループを分けて作成
□ 外部テスター向けのベータ版 App Review 情報を用意
□ テスト内容（確認してほしい観点）をテスター向けメモに記載
□ フィードバックの受け取り窓口を決めて周知
□ クラッシュレポートの確認担当と頻度を決定`,
  },
  {
    id: "privacy-checklist",
    title: "プライバシー申告チェックリスト",
    filePath: "App Store Connect > アプリのプライバシー",
    description:
      "データ収集の申告漏れを防ぐため、アプリ本体と組み込み SDK の両面から確認するチェックリストです。",
    code: `［プライバシー申告チェック］
□ 自アプリが収集するデータの種類を洗い出し済み
□ 組み込み SDK（解析・広告・クラッシュ等）の収集分を確認済み
□ データごとに用途とユーザーへの紐付けの有無を整理済み
□ トラッキングに当たる収集があるか判定済み
□ プライバシーポリシーの記載と申告内容が一致
□ プライバシーマニフェストの申告と矛盾がない`,
  },
  {
    id: "update-checklist",
    title: "アップデート申請チェックリスト",
    filePath: "App Store Connect > バージョン",
    description:
      "公開済みアプリのアップデートを提出する際に、変更範囲とリリース方式を確認するチェックリストです。",
    code: `［アップデート申請チェック］
□ 修正済みビルドをアップロードし、新バージョンに紐付け済み
□ リリースノート（更新内容）を記入済み
□ 対応 OS・対象機種の変更有無を確認済み
□ 新しい iOS での主要画面の動作確認済み
□ リリース方式（手動 / 自動 / 段階的）を選択済み
□ 公開後のクラッシュ・レビュー確認の担当を決定`,
  },
];

export const iosFaqs: FaqItem[] = [
  {
    id: "faq-need-program",
    category: "基本・登録",
    question: "iOS アプリを App Store で配布するには何が必要ですか？",
    answer:
      "Apple Developer Program への登録（年額 $99）が必要です。登録後に App Store Connect でアプリを作成し、ビルドのアップロード、プロダクトページの設定、プライバシー申告を経て審査へ提出します。無料の開発者アカウントだけでは App Store への配布はできません。",
  },
  {
    id: "faq-free-start",
    category: "基本・登録",
    question: "無料でも iOS アプリ開発は始められますか？",
    answer:
      "はい。Xcode は無料でダウンロードでき、開発者アカウントの作成も無料です（公式プログラムページ）。学習や試作、自分の環境での動作確認は無料の範囲で始められ、App Store への配布を行う段階で有料メンバーシップが必要になります。",
  },
  {
    id: "faq-latest-ios",
    category: "基本・登録",
    question: "最新の iOS バージョンはどこで確認できますか？",
    answer:
      "Apple セキュリティリリースページと iOS & iPadOS リリースノートが公式の確認先です。本ページの確認時点（2026年12月3日）では、セキュリティリリースページ掲載の最新は iOS 27.2.1（2026年11月9日、iPhone 11 以降向け）です。提出要件に関わる変更は開発者ニュースでも告知されます。",
  },
  {
    id: "faq-swift-vs-swiftui",
    category: "開発・配布",
    question: "Swift と SwiftUI は何が違いますか？",
    answer:
      "Swift はプログラミング言語そのもので、SwiftUI はその Swift で UI を宣言的に構築するためのフレームワークです。アプリのロジックも UI も Swift で書き、画面構築の部分に SwiftUI（または UIKit）を使います。どちらも Apple 公式ドキュメントにリファレンスがあります。",
  },
  {
    id: "faq-testflight-vs-store",
    category: "開発・配布",
    question: "TestFlight と App Store 公開は何が違いますか？",
    answer:
      "TestFlight は招待したテスターだけにベータ版を配る仕組みで、フィードバック収集が目的です。App Store 公開は審査を通過したアプリを全ユーザーに届ける正式な配布です。外部テスター向けの TestFlight 配布はベータ版 App Review の対象になる点も押さえておきます。",
  },
  {
    id: "faq-enterprise",
    category: "開発・配布",
    question: "社内専用のアプリを配る方法はありますか？",
    answer:
      "Apple Developer Enterprise Program（年額 $299）が、組織の従業員向けに社内専用アプリを App Store を介さず配布する仕組みです。対象は要件を満たす組織に限られるため、条件は公式ページで確認してください。取引先など特定の組織への限定配布には、カスタムアプリ配布という選択肢もあります。",
  },
  {
    id: "faq-small-business",
    category: "開発・配布",
    question: "手数料を抑える制度はありますか？",
    answer:
      "App Store Small Business Program があり、条件を満たす小規模事業者は有料アプリと Apple In-App Purchase の手数料率が 15% に軽減されます。対象条件と参加方法は公式ページで確認してください。",
  },
  {
    id: "faq-wwdc-videos",
    category: "開発・配布",
    question: "WWDC のセッション動画はどこで見られますか？",
    answer:
      "Apple 公式の Videos ページと WWDC のページで公開されています。新機能の解説はセッション動画とあわせて、対応するドキュメントとリリースノートを読むと理解が早まります。",
  },
  {
    id: "faq-signing-error",
    category: "開発・配布",
    question: "署名や証明書のエラーが出たら何を確認しますか？",
    answer:
      "まず Xcode ドキュメントの署名とケイパビリティの解説で、証明書・App ID・プロビジョニングプロファイルの関係を確認します。Xcode の自動署名管理を使っている場合は、対象ターゲットの設定とサインイン中のアカウントが正しいかもあわせて確認します。",
  },
  {
    id: "faq-review-checks",
    category: "審査・プライバシー",
    question: "審査では何を確認されますか？",
    answer:
      "App Review ガイドラインに基づいて、安全性、性能、ビジネス（課金の扱いなど）、デザイン、法務（プライバシーなど）の観点で確認されます。要件はガイドライン本文が正本なので、提出前に自アプリに関係する節を最新版で確認してください。",
  },
  {
    id: "faq-privacy-label",
    category: "審査・プライバシー",
    question: "プライバシーの「栄養ラベル」とは何ですか？",
    answer:
      "App Store のプロダクトページに表示される、アプリのデータ収集の要約表示のことです。収集するデータの種類と用途を App Store Connect で申告すると、その内容がユーザー向けに表示されます。組み込み SDK が収集する分も含めて申告する必要があります。",
  },
  {
    id: "faq-supported-os",
    category: "審査・プライバシー",
    question: "対応する iOS バージョンはどう決めればいいですか？",
    answer:
      "Apple セキュリティリリースページで各バージョンの対象機種と更新状況を確認し、利用者の機種分布とあわせて判断するのが基本です。古いバージョンを切り捨てると対象機種が外れるため、セキュリティ更新が続いている範囲かどうかも判断材料になります。",
  },
];
