// 資格情報局の学習コンテンツ用 型定義
// AWS情報局（src/data/aws-types.ts）の学習コンテンツ形式
// （分野→単元→要点＋試験のコツ／確認問題／よくある誤解／学習ステップ）を
// 資格情報局向けに写した型。実データは src/data/shikaku-study.ts に置く。
// ※ 出題割合（weight）は、対象資格の多くで公式に公表されていないため型に含めない。

export interface ShikakuStudyTopic {
  id: string;
  title: string;
  /** 単元が扱う対象（科目・論点名） */
  subjects: string[];
  /** 要点まとめ（自分の言葉で書いた解説の要点） */
  keyPoints: string[];
  /** 試験のコツ・出題傾向への向き合い方 */
  examTip: string;
}

export interface ShikakuStudyDomain {
  id: string;
  number: number;
  title: string;
  summary: string;
  topics: ShikakuStudyTopic[];
}

export interface ShikakuStudyStep {
  step: number;
  title: string;
  detail: string;
}

export interface ShikakuStudyQuestion {
  id: string;
  domainId: string;
  domainLabel: string;
  difficulty: "基礎" | "標準" | "応用";
  selectCount: 1;
  question: string;
  options: string[];
  correctIndices: number[];
  explanation: string;
  keywords: string[];
  /** 出典明記: どの公式資料の出題範囲・形式に基づいて自作したか */
  source: string;
}

export interface ShikakuStudyPitfall {
  id: string;
  trap: string;
  whyWrong: string;
  correctApproach: string;
}

export interface ShikakuStudyContent {
  certId: string;
  /** 単元構成の根拠（公式の出題範囲・試験科目のどこに基づくか） */
  basis: string;
  steps: ShikakuStudyStep[];
  domains: ShikakuStudyDomain[];
  questions?: ShikakuStudyQuestion[];
  pitfalls?: ShikakuStudyPitfall[];
}
