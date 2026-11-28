// Muse情報局のコンテンツデータ
// 出どころ: Meta ニュースルーム公式発表
//   - "Introducing Muse: The World's First Personal AI Agent Built for Everyone"（2026-09-08）
//     https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/
//   - 「Meta、パーソナルAIエージェント『Muse』を日本で提供開始」（2026-10-23）
//     https://about.fb.com/ja/news/2026/10/muse-personal-ai-agent-launches-in-japan/
// プラン情報の出どころ: Meta 公式ヘルプ "About Muse subscriptions"（www.meta.com/help、
//   2026-11-29 に内容を確認）。Mac アプリの出どころ: AI at Meta "Download Muse"
//   （ai.meta.com/muse/download、2026-11-29 に内容を確認）。
//   ※ 上記2ページは自動取得（HTTP GET）で 400 を返すため、本サイトのリンク集には含めず出典としてのみ明記する。
// ※ 架空の社内制度・数値・事例は記載せず、公式発表で確認できる内容のみを掲載しています。
// ※ 本ページの Muse は Meta のパーソナルAIエージェント Muse であり、
//    Anthropic の Claude / Muse（/claude-code-info）とは別製品です。

export const MUSE_NEWSROOM_URL =
  "https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/";
export const MUSE_JAPAN_NEWSROOM_URL =
  "https://about.fb.com/ja/news/2026/10/muse-personal-ai-agent-launches-in-japan/";

export interface MuseOverview {
  name: string;
  provider: string;
  tagline: string;
  summary: string;
  keyPoints: string[];
  docUrl: string;
}

export const museOverview: MuseOverview = {
  name: "Muse",
  provider: "Meta",
  tagline: "伝えるだけで、計画を立ててタスクを進めるパーソナルAIエージェント",
  summary:
    "Muse は Meta のパーソナルAIエージェントです。質問に答えるだけでなく、利用者の目標達成を能動的にサポートし、実際にタスクを進めることができます。利用者ごとに隔離されたクラウド上の専用仮想マシン「Muse Secure VM」上で動作し、Muse アプリや WhatsApp から、他の人にメッセージを送るのと同じ感覚で対話できます。日本では 2026年10月23日に提供が開始され、北米以外では初の提供地域となりました。",
  keyPoints: [
    "やるべきことを伝えるだけで、Muse が計画を立て、必要な作業を進める",
    "基盤モデルは Meta の Muse Spark（発表時点）",
    "利用者ごとの専用環境 Muse Secure VM 上で動作し、データと認証情報を安全に保管",
    "時間のかかるタスクはアプリを閉じた後も継続し、変化や承認が必要な場面で通知する",
    "多くの基本的な機能は無料で利用でき、有料サブスクリプションプランも用意されている",
    "Mac 向けアプリも AI at Meta の公式ダウンロードページで案内されている",
  ],
  docUrl: MUSE_NEWSROOM_URL,
};

export interface MuseAccess {
  id: string;
  surface: string;
  howTo: string;
  docUrl: string;
}

export const museAccess: MuseAccess[] = [
  {
    id: "ios-app",
    surface: "iOS アプリ",
    howTo: "iPhone 向け Muse アプリから利用する。日本では 2026年10月23日に提供開始。",
    docUrl: MUSE_JAPAN_NEWSROOM_URL,
  },
  {
    id: "android-app",
    surface: "Android アプリ",
    howTo: "Android 向け Muse アプリから利用する。日本では 2026年10月23日に提供開始。",
    docUrl: MUSE_JAPAN_NEWSROOM_URL,
  },
  {
    id: "web",
    surface: "Web（muse.ai）",
    howTo: "ブラウザから muse.ai にアクセスして利用する。アプリと同じアカウントで作業を引き継げる。",
    docUrl: MUSE_JAPAN_NEWSROOM_URL,
  },
  {
    id: "whatsapp",
    surface: "WhatsApp",
    howTo: "WhatsApp から直接メッセージを送って対話できる（グローバル発表での案内）。",
    docUrl: MUSE_NEWSROOM_URL,
  },
];

export type CapabilityCategory =
  | "すべて"
  | "タスク実行"
  | "目標・計画"
  | "連携・決済"
  | "記憶・提案"
  | "コミュニケーション";

export interface MuseCapability {
  id: string;
  category: Exclude<CapabilityCategory, "すべて">;
  name: string;
  summary: string;
  details: string[];
  docUrl: string;
}

export const museCapabilities: MuseCapability[] = [
  {
    id: "task-execution",
    category: "タスク実行",
    name: "タスクの代行実行",
    summary:
      "メールの送信や旅行の予約といったタスクを、伝えるだけで代行します。特別な使い方を覚える必要はありません。",
    details: [
      "やるべきことを伝えると、Muse が計画を立て、必要な作業を進める",
      "ブラウザを開き、フォームに入力するなど、利用者に代わってさまざまな操作を行う",
      "利用者の代わりに交渉を行うこともできる（グローバル発表）",
    ],
    docUrl: MUSE_JAPAN_NEWSROOM_URL,
  },
  {
    id: "background-work",
    category: "タスク実行",
    name: "バックグラウンドでの継続作業",
    summary:
      "時間のかかるタスクは、利用者がアプリを閉じた後も作業を続けます。",
    details: [
      "状況に変化があったときに通知する",
      "メールの送信や商品の購入など、承認が必要になったときに確認を求める",
      "長時間のタスクでも進捗を追う必要がない",
    ],
    docUrl: MUSE_JAPAN_NEWSROOM_URL,
  },
  {
    id: "goal-planning",
    category: "目標・計画",
    name: "目標に向けた計画づくりと自律的な推進",
    summary:
      "日常のタスクだけでなく、より大きな目標にも取り組めます。",
    details: [
      "目標を伝えると、一人ひとりに合わせた計画づくりを手伝う",
      "時間やリソースの調整を行い、その後は自律的に作業を進める",
      "生活の変化に合わせて、トレーニング計画などを調整する（グローバル発表の例）",
    ],
    docUrl: MUSE_NEWSROOM_URL,
  },
  {
    id: "connectors",
    category: "連携・決済",
    name: "コネクターによるサービス連携",
    summary:
      "普段使っているアプリやサービスと連携することで、幅広い日常業務をサポートします。",
    details: [
      "Gmail、Google カレンダー、Instagram などと連携し、メールの管理やスケジュール調整、保存したコンテンツの活用ができる",
      "Stripe、Shopify、Trip.com、Agoda、Klook などグローバルなサービスとも連携し、ショッピングや旅行の計画・予約に活用できる",
      "接続するアプリとアクセス範囲は利用者が選択する",
    ],
    docUrl: MUSE_JAPAN_NEWSROOM_URL,
  },
  {
    id: "japan-connectors",
    category: "連携・決済",
    name: "日本のサービスとの連携拡大（発表内容）",
    summary:
      "日本の利用者にとって身近なサービスとの連携を進めていく方針が、日本での提供開始とともに発表されました。",
    details: [
      "フリーマーケットアプリ「メルカリ」（株式会社メルカリ）",
      "家計・資産の見える化ができる「マネーフォワード ME」（マネーフォワードホーム株式会社）",
      "「チケットぴあ」（ぴあ株式会社）",
      "※ いずれも提供開始時点で「連携を進めていく」と発表されたもので、利用可否は各サービスの案内を確認すること",
    ],
    docUrl: MUSE_JAPAN_NEWSROOM_URL,
  },
  {
    id: "payments-link",
    category: "連携・決済",
    name: "Link（Stripe）による決済",
    summary:
      "支払いの場面では、Stripe の Link を使ってチェックアウトできます（グローバル発表）。",
    details: [
      "Link の購入者保護の対象となる初の AI エージェントと発表されている（対象商品の破損・紛失補償、価格下落時の補償、手数料無料の返品、返品保証）",
      "Link のエージェント向けウォレットがワンタイム利用のカードを生成し、実際のカード情報を隠したまま購入できる",
      "購入など重要な操作の前には、必ず利用者本人に確認する",
    ],
    docUrl: MUSE_NEWSROOM_URL,
  },
  {
    id: "memory-suggestions",
    category: "記憶・提案",
    name: "記憶に基づく提案",
    summary:
      "Muse は利用者にとって大切なことを記憶し、過去の会話をふまえて提案したり行動したりできます。",
    details: [
      "一度だけ伝えられた詳細にもとづいて行動できる",
      "Instagram で保存したレシピ動画を買い物リストに変える（グローバル発表の例）",
      "友人の食事制限を覚えておき、招待を送る前に反映する（グローバル発表の例）",
      "覚えたことは「忘れて」と指示して消すことができる",
    ],
    docUrl: MUSE_NEWSROOM_URL,
  },
  {
    id: "connect-announcements",
    category: "コミュニケーション",
    name: "Meta Connect で発表された新機能（日本提供は別途案内）",
    summary:
      "Meta Connect では、リアルタイムに会話できる Muse の新機能が紹介されました。日本での提供状況は別途案内とされています。",
    details: [
      "長時間の自然な会話を続けながら、バックグラウンドでタスクを処理できる高度な音声モード",
      "表現豊かなアバターを実現する「Muse Realtime Avatar」（英語のみ）",
      "タスクの処理やコミュニケーションに活用できる Muse 独自のメールアドレス",
      "※ これらの機能の日本での提供状況については、別途案内すると発表されている",
    ],
    docUrl: MUSE_JAPAN_NEWSROOM_URL,
  },
];

export interface MuseSecurityPoint {
  id: string;
  title: string;
  description: string;
  docUrl: string;
}

export const museSecurityPoints: MuseSecurityPoint[] = [
  {
    id: "secure-vm",
    title: "利用者ごとの専用環境「Muse Secure VM」",
    description:
      "Muse は専用の仮想マシン上で動作します。他の利用者のエージェントから到達できないよう隔離されたクラウド上の専用環境に、Muse 本体と利用者のデータが置かれます。",
    docUrl: MUSE_NEWSROOM_URL,
  },
  {
    id: "sentinel",
    title: "Sentinel エージェントによるアクセス管理",
    description:
      "Muse とはシステムレベルで分離された Sentinel（センチネル）エージェントが同じマシン上で動作し、インターネットへのアクセスを管理します。Sentinel の承認なしに Muse の処理がインターネットへ到達することはありません。",
    docUrl: MUSE_NEWSROOM_URL,
  },
  {
    id: "credentials-invisible",
    title: "パスワード・支払い方法は Muse から見えない",
    description:
      "接続したサービスの認証情報は安全な保管領域に保存され、Muse は利用者のパスワードや支払い方法を確認できません。ブラウザへ利用者自身が入力したパスワードも Muse からは見えません。",
    docUrl: MUSE_NEWSROOM_URL,
  },
  {
    id: "approval-and-audit",
    title: "重要な操作前の本人確認と操作履歴",
    description:
      "メールの送信や商品の購入など重要な操作の前には、利用者本人に確認します。Muse が行った操作と、今後行う予定の操作の履歴（監査証跡）はいつでも確認できます。",
    docUrl: MUSE_JAPAN_NEWSROOM_URL,
  },
  {
    id: "access-control",
    title: "接続と権限は利用者が管理",
    description:
      "接続するアプリやアクセスの範囲は利用者が選択でき、権限の変更や接続解除もいつでも行えます。メールについては、読むだけか送信も許可するかといった粒度で選べます。",
    docUrl: MUSE_NEWSROOM_URL,
  },
  {
    id: "privacy-controls",
    title: "広告との分離と学習利用のオプトアウト",
    description:
      "Muse は、利用者の会話や仮想マシン内のデータを Meta の広告システムと共有しません。また、Muse とのやりとりを Meta の AI モデルの学習に利用させないよう、オプトアウトすることもできます。",
    docUrl: MUSE_JAPAN_NEWSROOM_URL,
  },
  {
    id: "forget",
    title: "覚えたことを忘れさせることができる",
    description:
      "Muse が記憶した内容は、利用者が「忘れて」と指示することで特定の内容を消すことができます。",
    docUrl: MUSE_NEWSROOM_URL,
  },
];

export interface MusePlan {
  id: string;
  name: string;
  price: string;
  weeklyAllowance: string;
  extra: string;
}

// プラン情報の出どころ: Meta 公式ヘルプ "About Muse subscriptions"（2026-11-29 確認、米ドル表記）。
// 地域・アカウントにより内容が異なる場合があり、申込時に表示される内容が正本です。
export const musePlans: MusePlan[] = [
  {
    id: "free",
    name: "無料プラン",
    price: "無料",
    weeklyAllowance: "利用量の上限あり",
    extra: "上限に達した場合は、プランへの加入か上限のリフレッシュを待つ",
  },
  {
    id: "power",
    name: "Power プラン",
    price: "$20/月（公式ヘルプ記載）",
    weeklyAllowance: "週 500M Muse トークン",
    extra: "電話 10回/日",
  },
  {
    id: "maximum",
    name: "Maximum プラン",
    price: "$100/月（公式ヘルプ記載）",
    weeklyAllowance: "週 3B Muse トークン",
    extra: "電話 20回/日",
  },
];

export const musePlanNote =
  "サブスクリプションは解約しない限り毎月自動更新されます（公式ヘルプ記載）。料金・内容は地域やアカウントにより異なる場合があるため、申込時にアプリや公式サイトで表示される内容を確認してください。";

export interface MuseFaq {
  id: string;
  question: string;
  answer: string;
}

export const museFaqs: MuseFaq[] = [
  {
    id: "what-is-muse",
    question: "Muse とは何ですか？",
    answer:
      "Meta のパーソナルAIエージェントです。質問に答えるだけでなく、やるべきことを伝えるだけで計画を立て、メールの送信や旅行の予約などのタスクを実際に進め、目標達成を能動的にサポートします。Anthropic の Claude とは別製品です。",
  },
  {
    id: "available-in-japan",
    question: "日本で使えますか？",
    answer:
      "はい。2026年10月23日に日本での提供が開始されました。北米以外では初の提供地域です。iOS、Android、および Web（muse.ai）で利用できます。",
  },
  {
    id: "pricing",
    question: "料金はかかりますか？",
    answer:
      "多くの基本的な機能は無料で利用できます（利用量の上限あり）。より多く使いたい方向けに、公式ヘルプでは Power プラン（$20/月、週 500M Muse トークン）と Maximum プラン（$100/月、週 3B Muse トークン）が案内されています。地域や申込経路により異なる場合があるため、申込時の表示を確認してください。",
  },
  {
    id: "works-in-background",
    question: "アプリを閉じても作業してくれますか？",
    answer:
      "はい。時間のかかるタスクはアプリを閉じた後も継続します。状況に変化があったときや、メールの送信・商品の購入など承認が必要になったときに通知します。",
  },
  {
    id: "credentials-safety",
    question: "パスワードやカード情報が Muse に見られることはありますか？",
    answer:
      "ありません。Muse は利用者のパスワードや支払い方法を確認できない設計で、認証情報は安全な保管領域に保存されます。また、Muse とは分離された Sentinel エージェントがインターネットへのアクセスを管理します。",
  },
  {
    id: "approval-before-action",
    question: "勝手にメールを送ったり購入したりしませんか？",
    answer:
      "メールの送信や商品の購入など重要な操作の前には、必ず利用者本人に確認します。Muse が行った操作と今後行う予定の操作の履歴も確認できます。",
  },
  {
    id: "disconnect-services",
    question: "連携したサービスを外したり、権限を変えたりできますか？",
    answer:
      "できます。接続するアプリやアクセスの範囲は利用者が選択でき、権限の変更や接続解除はいつでも行えます。Muse とのやりとりを AI モデルの学習に利用させないオプトアウトも可能です。",
  },
  {
    id: "ads-data",
    question: "会話データが広告に使われることはありますか？",
    answer:
      "公式発表では、Muse は利用者の会話や仮想マシン内のデータを Meta の広告システムと共有しないとされています。",
  },
  {
    id: "connect-features-japan",
    question: "Meta Connect で発表された音声モードやアバターは日本でも使えますか？",
    answer:
      "日本での提供状況については別途案内すると発表されています。提供開始と同時にすべての新機能が日本で使えるわけではない点に注意してください。",
  },
];

export interface OfficialDocLink {
  label: string;
  href: string;
  description: string;
}

export const officialDocLinks: OfficialDocLink[] = [
  {
    label: "Introducing Muse: The World's First Personal AI Agent Built for Everyone（Meta ニュースルーム、2026-09-08）",
    href: MUSE_NEWSROOM_URL,
    description:
      "Muse のグローバル発表記事。仕組み、Secure VM と Sentinel、Link による決済、プライバシー設計の一次情報。",
  },
  {
    label: "Meta、パーソナルAIエージェント「Muse」を日本で提供開始（Meta ニュースルーム、2026-10-23）",
    href: MUSE_JAPAN_NEWSROOM_URL,
    description:
      "日本での提供開始の公式発表。日本で利用できるサービス連携（Gmail 等）と、国内サービスとの連携拡大の方針を掲載。",
  },
];
