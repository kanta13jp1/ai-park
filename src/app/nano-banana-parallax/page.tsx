import Link from "next/link";
import { ArrowLeft, FlaskConical, Layers3, ScanEye, ShieldCheck } from "lucide-react";
import ParallaxExperience from "@/components/nano-banana-parallax/ParallaxExperience";

/**
 * 出どころ: 2026-12-10 に gemini-nano-banana-3 と Google の
 * nano-banana-parallax スキルで生成した PoC。数値は画像ファイルの再測と、
 * 移植元 QA 記録（qa_result.txt / qa_log.txt / qa-captures/qa_report.json）に
 * 残っている実測だけを掲載する。生成コストの推定額は掲載しない。
 */

const measuredItems = [
  {
    label: "画像レイヤー",
    value: "3シーン × 3層",
    detail: "背景・中景・近景のWebP 9枚。各3840 × 2160ピクセル。",
  },
  {
    label: "WebP合計",
    value: "5,977,576バイト",
    detail: "9ファイルの合計を2026-12-10に再測。",
  },
  {
    label: "移植元QAキャプチャ",
    value: "18点",
    detail: "1440×900、1366×768、390×844、動きを抑えた表示。",
  },
  {
    label: "移植元QA結果",
    value: "コントラスト10/10",
    detail: "QA記録上の実行時・素材エラーは0件。",
  },
];

const sceneSummaries = [
  {
    title: "場面 1：雪の夜に灯る窓",
    body: "雪景色の背景、ランタンと作業台の中景、松枝の近景を重ね、スクロールの入口で奥行きを確認します。",
  },
  {
    title: "場面 2：作業台の奥行き",
    body: "工房内部、組みかけの木製ランタンが載る作業台、照明と柱の近景を使い、横方向の視差を確認します。",
  },
  {
    title: "場面 3：夜明けのランタン",
    body: "夜明けの窓光、木製ランタン、松枝の近景を重ね、場面遷移の終端と文字パネルの読みやすさを確認します。",
  },
];

export default function NanoBananaParallaxPage() {
  return (
    <div className="min-h-screen bg-[#12141a] text-slate-100">
      <header className="border-b border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(216,138,59,0.22),transparent_34rem),linear-gradient(135deg,#12141a,#1b1f2a)]">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 md:py-10 lg:px-8">
          <Link
            href="/agent-tools"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-200 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            エージェント・ツールに戻る
          </Link>

          <div className="mt-7 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/10 px-3 py-1 text-xs font-black text-amber-100">
              <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
              🧪 PoC中
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold text-slate-200">
              AI生成画像
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold text-slate-200">
              スクロール駆動
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            <span className="inline-block">Nano Banana 3</span>{" "}
            <span className="inline-block">パララックスPoC</span>
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-200 sm:text-base">
            gemini-nano-banana-3で生成した画像を背景・中景・近景に分け、スクロール量とポインター移動で奥行きを出す技術PoCです。下へスクロールすると、雪の夜、作業台、夜明けのランタンの3場面へ切り替わります。
          </p>
          <p className="mt-4 max-w-3xl rounded-2xl border border-amber-300/30 bg-amber-400/10 px-4 py-3 text-xs leading-6 text-amber-50 sm:text-sm">
            描かれた工房はAI生成画像上の場面です。実在する施設の案内や、申込を受け付けるページではありません。
          </p>

          <dl className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {measuredItems.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-sm"
              >
                <dt className="text-[11px] font-black tracking-[0.12em] text-amber-200">
                  {item.label}
                </dt>
                <dd className="mt-1 text-lg font-black text-white">{item.value}</dd>
                <dd className="mt-1 text-xs leading-5 text-slate-300">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <ParallaxExperience />

      <section className="bg-slate-50 px-4 py-12 text-slate-900 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-6xl space-y-12">
          <div>
            <p className="text-xs font-black tracking-[0.14em] text-amber-700">
              MEASURED RECORD
            </p>
            <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
              実測記録と構成
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
              ここに載せる数値は、画像ファイルの再測と移植元PoCのQA記録で確認できた範囲だけです。AI Parkへ移植した表示は、固定サイドバーの内側で動くstickyステージに変更しています。
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <Layers3 className="h-6 w-6 text-amber-600" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-black">9枚の画像レイヤー</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                3シーンそれぞれに背景・中景・近景があり、合計9枚です。各画像は3840 × 2160ピクセル、WebPの合計は5,977,576バイトでした。
              </p>
            </article>
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <ScanEye className="h-6 w-6 text-amber-600" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-black">移植元PoCのQA</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                QA記録ではキャプチャ18点、ピクセルコントラスト監査10/10合格、ページ実行時エラーと素材エラー0件でした。これは移植前の単体PoCに対する記録です。
              </p>
            </article>
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <ShieldCheck className="h-6 w-6 text-amber-600" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-black">動きへの配慮</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                OSやブラウザで動きを抑える設定が有効な場合は、視差移動とポインター追従を止めて場面を切り替えます。ステージ上のボタンでも視差を止められます。
              </p>
            </article>
          </div>

          <div>
            <h2 className="text-2xl font-black tracking-tight">3場面の内容</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {sceneSummaries.map((scene) => (
                <article
                  key={scene.title}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <h3 className="text-base font-black leading-6">{scene.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{scene.body}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-black">掲載範囲</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-600">
              <li>画像は2026-12-10にgemini-nano-banana-3とGoogleのnano-banana-parallaxスキルで生成したPoC素材です。</li>
              <li>工房、作業台、ランタンはAI生成画像上の場面で、実在する施設や製品の写真ではありません。</li>
              <li>このページでは施設案内、予定、定員、申込受付を扱いません。</li>
              <li>本番実機確認前のため、機能ステータスはPoC中として登録しています。</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
