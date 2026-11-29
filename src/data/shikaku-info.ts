// 資格情報局のコンテンツデータ
// 出どころ: 各資格の実施団体・試験実施機関の公式サイト。
// 掲載する全 URL は 2026-11-29 に GET で最終遷移先 URL・HTTP 200・ページタイトルを実測確認済み。
// 試験時期は公式ページに明記された内容のみを記載し、合格率などの数値は掲載していません。
// - 法務: 行政書士試験研究センター / 法務省 / 不動産適正取引推進機構 / 東京商工会議所
// - 税務: 国税庁（税理士試験） / 全国経理教育協会（税務会計能力検定）
// - 財務: 日本FP協会 / 金融財政事情研究会 / 日本証券アナリスト協会
// - 経理: 日本商工会議所 / 建設業振興基金 / 職業技能振興会
// - その他: 日本中小企業診断士協会連合会 / 全国社会保険労務士会連合会 試験センター / IPA
// ※ 税務会計能力検定の公式サイト（zenkei.or.jp）は、確認環境からのアクセスが HTTP 403 で
//   遮断され実測確認できなかったため、リンクを掲載していません（資格名と実施団体のみ）。
// ※ 架空の社内制度・数値・事例は記載せず、公式情報へのリンク集として構成しています。

export interface ShikakuLink {
  label: string;
  href: string;
}

export interface ShikakuCertification {
  id: string;
  name: string;
  organizer: string;
  description: string;
  examTiming?: string;
  examLinks: ShikakuLink[];
  studyLinks: ShikakuLink[];
  note?: string;
  relatedHub?: ShikakuLink;
}

export interface ShikakuCategory {
  id: string;
  name: string;
  tagline: string;
  certifications: ShikakuCertification[];
}

export interface ShikakuOverview {
  name: string;
  tagline: string;
  summary: string;
  keyPoints: string[];
}

export const shikakuOverview: ShikakuOverview = {
  name: "資格情報局",
  tagline: "法務・税務・財務・経理などの資格取得に向けた学習コンテンツと公式リンクの置き場",
  summary:
    "資格情報局は、法務・税務・財務・経理・その他の資格取得に向けた学習コンテンツを集めるためのページです。まずは各資格の実施団体が公開している公式の試験情報と、公式の過去問題・サンプル問題・出題範囲へのリンクを整理して掲載しています。試験日程や受験手続は年度によって変わるため、申込み前には必ず各公式ページで最新情報をご確認ください。",
  keyPoints: [
    "掲載リンクはすべて実施団体の公式ページで、実在確認（HTTP 200・ページタイトル）済みのものだけです",
    "試験時期は公式ページに明記された内容のみを記載しています",
    "合格率などの数値は、公式発表で裏付けが取れていないため掲載していません",
    "学習コンテンツ（学習ステップ・単元と要点）は全16資格に掲載し、確認問題は主要5資格（日商簿記・宅建士・行政書士・FP技能士・ITパスポート）から掲載しています",
  ],
};

export const shikakuCategories: ShikakuCategory[] = [
  {
    id: "legal",
    name: "法務",
    tagline: "法律・登記・不動産取引など、法務分野の資格",
    certifications: [
      {
        id: "gyoseishoshi",
        name: "行政書士",
        organizer: "一般財団法人 行政書士試験研究センター",
        description:
          "行政書士法に基づく国家資格です。官公署に提出する書類の作成や提出手続の代理などを扱います。",
        examTiming: "令和8年度は11月8日（日）",
        examLinks: [
          {
            label: "試験のご案内（公式）",
            href: "https://www.gyosei-shiken.or.jp/doc/guide/guide.html",
          },
        ],
        studyLinks: [
          {
            label: "過去の試験問題（公式）",
            href: "https://www.gyosei-shiken.or.jp/doc/exam/index.html",
          },
        ],
      },
      {
        id: "shihoshoshi",
        name: "司法書士",
        organizer: "法務省",
        description:
          "司法書士法に基づく国家資格です。登記・供託の手続代理や、裁判所・検察庁への提出書類の作成などを扱います。",
        examTiming: "令和8年度は筆記試験7月5日（日）、口述試験10月13日（火）",
        examLinks: [
          {
            label: "司法書士試験受験案内書（公式）",
            href: "https://www.moj.go.jp/MINJI/minji05_00756",
          },
        ],
        studyLinks: [
          {
            label: "令和8年度 司法書士試験問題（公式）",
            href: "https://www.moj.go.jp/MINJI/minji05_00777.html",
          },
        ],
      },
      {
        id: "takken",
        name: "宅地建物取引士（宅建士）",
        organizer: "一般財団法人 不動産適正取引推進機構",
        description:
          "宅地建物取引業法に基づく国家資格です。不動産取引における重要事項の説明などを行う専門資格です。",
        examTiming: "令和8年度は10月18日（日）",
        examLinks: [{ label: "宅建試験（公式）", href: "https://www.retio.or.jp/exam/" }],
        studyLinks: [
          {
            label: "過去の試験問題及び正解番号表（公式）",
            href: "https://www.retio.or.jp/exam/past_ques_ans/other/",
          },
        ],
      },
      {
        id: "business-houmu",
        name: "ビジネス実務法務検定試験（ビジネス法務検定）",
        organizer: "東京商工会議所",
        description:
          "企業活動に関わる法律知識と法務実務の能力を問う検定試験です。1級から3級があり、2級・3級はIBT/CBT方式で実施されます。",
        examTiming:
          "2級・3級は年2回（2026年度は第59回 6月18日〜7月6日、第60回 10月22日〜11月9日）",
        examLinks: [
          {
            label: "試験要項・受験案内（公式）",
            href: "https://kentei.tokyo-cci.or.jp/houmu/exam-info/",
          },
        ],
        studyLinks: [
          {
            label: "公式テキスト・学習サポート（公式）",
            href: "https://kentei.tokyo-cci.or.jp/houmu/support/",
          },
        ],
      },
      {
        id: "chizai-kanri",
        name: "知的財産管理技能検定",
        organizer: "一般財団法人 知的財産研究教育財団",
        description:
          "特許・商標・著作権など、知的財産の管理・活用に関する知識と技能を問う国家検定です。",
        examTiming: "年3回実施（3月・7月・11月）",
        examLinks: [
          {
            label: "試験要綱（公式）",
            href: "https://www.kentei-info-ip-edu.org/exam/",
          },
        ],
        studyLinks: [
          {
            label: "過去問題（公式、過去3回分を公開）",
            href: "https://www.kentei-info-ip-edu.org/gakushujoho/kakomon/",
          },
        ],
      },
    ],
  },
  {
    id: "tax",
    name: "税務",
    tagline: "税法・税務申告など、税務分野の資格",
    certifications: [
      {
        id: "zeirishi",
        name: "税理士",
        organizer: "国税庁（試験は国税審議会が実施）",
        description:
          "税理士法に基づく国家資格です。税務代理・税務書類の作成・税務相談を行う税務の専門家です。",
        examTiming: "年1回、8月上旬の3日間（令和8年度は8月4日〜6日）",
        examLinks: [
          {
            label: "税理士試験（公式）",
            href: "https://www.nta.go.jp/taxes/zeirishi/zeirishishiken/zeirishi.htm",
          },
        ],
        studyLinks: [
          {
            label: "試験問題・答案用紙及び正誤表（公式、第76回）",
            href: "https://www.nta.go.jp/taxes/zeirishi/zeirishishiken/shikenkekka/76/touanyoushi.htm",
          },
          {
            label: "出題のポイント（公式、令和8年度）",
            href: "https://www.nta.go.jp/taxes/zeirishi/zeirishishiken/point2026/index.htm",
          },
        ],
      },
      {
        id: "zeimu-kaikei",
        name: "税務会計能力検定",
        organizer: "公益社団法人 全国経理教育協会",
        description: "税法の知識と、税務会計に関する実務能力を測る検定試験です。",
        examLinks: [],
        studyLinks: [],
        note: "公式サイト（zenkei.or.jp）は、本ページ制作時の確認環境からアクセス制限（HTTP 403）のため実測確認ができず、リンクは未掲載です。最新の試験情報は公式サイトでご確認ください。",
      },
    ],
  },
  {
    id: "finance",
    name: "財務",
    tagline: "家計・資産運用・証券分析など、財務分野の資格",
    certifications: [
      {
        id: "fp-ginoushi",
        name: "FP技能士（ファイナンシャル・プランニング技能検定）",
        organizer: "日本FP協会 / 金融財政事情研究会（いずれも厚生労働大臣指定試験機関）",
        description:
          "家計・保険・税金・年金・不動産・相続など、生活設計と資産に関する知識を問う国家検定です。実技試験の内容は実施団体によって異なります。",
        examTiming:
          "2級・3級はCBT方式で通年実施（休止期間を除く）。1級実技（日本FP協会）は年1回（2026年度は9月13日）",
        examLinks: [
          {
            label: "試験要綱（日本FP協会）",
            href: "https://www.jafp.or.jp/exam/outline/",
          },
          {
            label: "FP技能検定（金融財政事情研究会）",
            href: "https://products.kinzai.or.jp/exam-fp/",
          },
        ],
        studyLinks: [
          {
            label: "試験問題・模範解答（日本FP協会）",
            href: "https://www.jafp.or.jp/exam/mohan/",
          },
          {
            label: "試験問題・模範解答（金融財政事情研究会）",
            href: "https://products.kinzai.or.jp/exam-fp/model-answers/",
          },
        ],
      },
      {
        id: "cma",
        name: "証券アナリスト（CMA）",
        organizer: "公益社団法人 日本証券アナリスト協会",
        description:
          "証券投資や企業分析に関する専門知識を体系的に学ぶ認定プログラムです。第1次・第2次の試験があります。",
        examTiming:
          "第1次は春・秋の年2回、第2次は年1回（2027年は第1次春4月25日、第2次6月6日、第1次秋9月26日）",
        examLinks: [
          {
            label: "CMA資格（公式）",
            href: "https://www.saa.or.jp/cma_program/index.html",
          },
        ],
        studyLinks: [
          {
            label: "第1次レベル学習教材（公式）",
            href: "https://www.saa.or.jp/cma_program/cma1/material/index.html",
          },
        ],
        note: "過去問題は受講者向けマイページでの提供のため、一般公開ページはありません。",
      },
      {
        id: "dc-planner",
        name: "DCプランナー",
        organizer: "一般社団法人 金融財政事情研究会・日本商工会議所（共同実施）",
        description:
          "確定拠出年金（DC）を中心に、年金・退職給付制度と老後の資産形成に関する知識を認定する試験です。",
        examTiming: "1級・2級はCBT方式で通年実施",
        examLinks: [
          {
            label: "DCプランナー認定試験（公式）",
            href: "https://products.kinzai.or.jp/exam/dc/",
          },
        ],
        studyLinks: [
          {
            label: "出題範囲・ガイドライン（商工会議所の検定試験）",
            href: "https://www.kentei.ne.jp/planner/class1/range",
          },
        ],
      },
    ],
  },
  {
    id: "accounting",
    name: "経理",
    tagline: "簿記・原価計算・給与計算など、経理分野の資格",
    certifications: [
      {
        id: "nissho-boki",
        name: "日商簿記検定",
        organizer: "日本商工会議所",
        description:
          "企業の経営活動の記録・計算・整理を行う簿記の技能を測る検定です。1級から3級があります。",
        examTiming:
          "統一試験は年3回（2026年度は6月14日・11月15日・2027年2月28日）。2級・3級はネット試験も随時受験できます",
        examLinks: [
          {
            label: "簿記（商工会議所の検定試験）",
            href: "https://www.kentei.ne.jp/bookkeeping",
          },
        ],
        studyLinks: [
          {
            label: "サンプル問題（公式）",
            href: "https://www.kentei.ne.jp/bookkeeping/sample",
          },
          {
            label: "出題区分表（公式）",
            href: "https://www.kentei.ne.jp/bookkeeping/exam-list",
          },
        ],
      },
      {
        id: "kensetsu-keirishi",
        name: "建設業経理士検定",
        organizer: "一般財団法人 建設業振興基金",
        description:
          "建設業における経理・原価計算の知識を問う検定です。1級・2級は建設業法施行規則に基づく登録経理試験です。",
        examTiming: "年2回（令和8年度は上期9月13日、下期2027年3月14日）",
        examLinks: [
          {
            label: "建設業経理検定試験とは（公式）",
            href: "https://www.keiri-kentei.jp/exam/index.html",
          },
        ],
        studyLinks: [
          {
            label: "過去の試験問題（公式）",
            href: "https://www.keiri-kentei.jp/exam/past/index.html",
          },
        ],
      },
      {
        id: "kyuyo-keisan",
        name: "給与計算実務能力検定",
        organizer: "一般財団法人 職業技能振興会",
        description:
          "給与計算に関する実務知識と計算技能を測る検定です。1級と2級があり、試験は公式テキストに準拠して出題されます。",
        examTiming: "2026年は11月22日（日）に実施",
        examLinks: [
          { label: "試験情報・1級（公式）", href: "https://fos.or.jp/shikaku/pc1/" },
          { label: "試験情報・2級（公式）", href: "https://fos.or.jp/shikaku/pc2/" },
        ],
        studyLinks: [
          {
            label: "検定公式テキスト案内（実務能力開発支援協会）",
            href: "https://jitsumu-up.jp/textbooks/",
          },
        ],
        note: "試験問題・模範解答は公式に公開されていません（実施団体の案内より）。公式テキストは検定公式テキストの編者である実務能力開発支援協会のページで案内されています。",
      },
    ],
  },
  {
    id: "other",
    name: "その他",
    tagline: "経営・労務・ITなど、その他の分野の資格",
    certifications: [
      {
        id: "chusho-shindanshi",
        name: "中小企業診断士",
        organizer: "一般社団法人 日本中小企業診断士協会連合会",
        description:
          "経営コンサルタントに関する国家資格です。企業の経営課題の診断・助言に必要な知識を、第1次試験と第2次試験で問います。",
        examTiming: "令和8年度は第1次試験8月1日（土）・2日（日）、第2次試験10月25日（日）",
        examLinks: [
          {
            label: "中小企業診断士試験のご案内（公式）",
            href: "https://www.jf-cmca.jp/contents/007_shiken.html",
          },
        ],
        studyLinks: [
          {
            label: "過去の試験問題（公式）",
            href: "https://www.jf-cmca.jp/contents/010_c_/shikenmondai.html",
          },
        ],
      },
      {
        id: "sharoshi",
        name: "社会保険労務士",
        organizer: "全国社会保険労務士会連合会 試験センター",
        description:
          "労働法令と社会保険制度の専門家である国家資格です。労働・社会保険に関する幅広い知識を問います。",
        examTiming: "第58回（令和8年度）は8月23日（日）",
        examLinks: [
          {
            label: "試験の概要（公式）",
            href: "https://www.sharosi-siken.or.jp/about/outline/",
          },
        ],
        studyLinks: [
          {
            label: "試験問題・正答（公式、合格発表ページに掲載）",
            href: "https://www.sharosi-siken.or.jp/results/",
          },
        ],
      },
      {
        id: "it-passport",
        name: "ITパスポート",
        organizer: "独立行政法人 情報処理推進機構（IPA）",
        description:
          "ITの基礎知識を問う国家試験で、IPAの情報処理技術者試験の一区分です。AI Park 内の情報処理技術者試験情報局でも取り上げています。",
        examTiming: "CBT方式で随時実施",
        examLinks: [
          {
            label: "ITパスポート試験（公式）",
            href: "https://www.ipa.go.jp/shiken/kubun/ip.html",
          },
        ],
        studyLinks: [
          {
            label: "過去問題（公式）",
            href: "https://www.ipa.go.jp/shiken/mondai-kaiotu/index.html",
          },
          {
            label: "試験要綱・シラバス（公式）",
            href: "https://www.ipa.go.jp/shiken/syllabus/index.html",
          },
        ],
        relatedHub: { label: "情報処理技術者試験情報局（AI Park 内）", href: "/ipa-info" },
      },
    ],
  },
];
