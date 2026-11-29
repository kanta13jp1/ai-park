import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ExternalLink,
  FileText,
  GraduationCap,
  Lightbulb,
  ListChecks,
  PiggyBank,
  Route,
  Scale,
  Sparkles,
  TriangleAlert,
} from "lucide-react";
import HeroBanner from "@/components/HeroBanner";
import UnderConstructionAlert from "@/components/UnderConstructionAlert";
import {
  shikakuCategories,
  shikakuOverview,
  type ShikakuLink,
} from "@/data/shikaku-info";
import { shikakuStudyByCertId } from "@/data/shikaku-study";
import type {
  ShikakuStudyContent,
  ShikakuStudyQuestion,
} from "@/data/shikaku-types";

const categoryIcons: Record<string, typeof Scale> = {
  legal: Scale,
  tax: FileText,
  finance: PiggyBank,
  accounting: Calculator,
  other: Sparkles,
};

const relatedHubs: ShikakuLink[] = [
  { label: "情報処理技術者試験情報局（IPA）", href: "/ipa-info" },
  { label: "AWS・クラウド情報局", href: "/aws-info" },
  { label: "Azure・Microsoft Azure情報局", href: "/azure-info" },
  { label: "GCP・Google Cloud情報局", href: "/gcp-info" },
  { label: "LPIC・Linux情報局", href: "/lpic-info" },
];

function ExternalLinkList({ links }: { links: ShikakuLink[] }) {
  return (
    <ul className="space-y-1.5">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-start gap-1.5 text-sm font-medium text-teal-700 underline decoration-teal-300 underline-offset-2 transition hover:text-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 rounded"
          >
            <ExternalLink className="mt-0.5 shrink-0" size={14} aria-hidden="true" />
            <span>{link.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function StudyQuestionCard({ question, index }: { question: ShikakuStudyQuestion; index: number }) {
  return (
    <article className="rounded-xl border border-gray-200 bg-slate-50/70 p-4 space-y-3">
      <p className="text-sm font-semibold text-slate-900">
        問{index + 1}
        <span className="ml-2 rounded-full bg-teal-100 px-2 py-0.5 text-xs font-medium text-teal-800">
          {question.domainLabel}
        </span>
        <span className="ml-1.5 rounded-full bg-slate-200 px-2 py-0.5 text-xs font-medium text-slate-600">
          {question.difficulty}
        </span>
      </p>
      <p className="text-sm leading-relaxed text-slate-800">{question.question}</p>
      <ol className="list-decimal space-y-1 pl-5 text-sm text-slate-700">
        {question.options.map((option) => (
          <li key={option}>{option}</li>
        ))}
      </ol>
      <details className="rounded-lg border border-teal-200 bg-white px-3 py-2">
        <summary className="cursor-pointer text-sm font-medium text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded">
          解答・解説を見る
        </summary>
        <div className="mt-2 space-y-2 text-sm leading-relaxed text-slate-700">
          <p>
            <span className="font-semibold text-slate-900">正解：</span>
            {question.correctIndices.map((i) => `${i + 1}. ${question.options[i]}`).join("、")}
          </p>
          <p>{question.explanation}</p>
          <p className="text-xs text-slate-500">
            キーワード：{question.keywords.join(" / ")}
          </p>
          <p className="text-xs text-slate-500">出典：{question.source}（自作問題）</p>
        </div>
      </details>
    </article>
  );
}

function StudyContentBlock({
  certName,
  content,
}: {
  certName: string;
  content: ShikakuStudyContent;
}) {
  const questionCount = content.questions?.length ?? 0;
  return (
    <section
      id={`study-${content.certId}`}
      aria-labelledby={`study-${content.certId}-heading`}
      className="scroll-mt-24 rounded-2xl border border-teal-100 bg-white p-5 shadow-sm space-y-5"
    >
      <div className="space-y-1">
        <h3
          id={`study-${content.certId}-heading`}
          className="flex items-center gap-2 text-base font-bold text-slate-900"
        >
          <BookOpen className="text-teal-600" size={18} aria-hidden="true" />
          {certName} の学習コンテンツ
        </h3>
        <p className="text-xs leading-relaxed text-slate-500">根拠：{content.basis}</p>
      </div>

      {/* 学習ステップ */}
      <div className="space-y-2">
        <h4 className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
          <Route className="text-teal-600" size={15} aria-hidden="true" />
          学習ステップ
        </h4>
        <ol className="space-y-2">
          {content.steps.map((step) => (
            <li key={step.step} className="flex min-w-0 items-start gap-3 text-sm">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-600 text-xs font-bold text-white">
                {step.step}
              </span>
              <span className="min-w-0">
                <span className="font-semibold text-slate-900">{step.title}</span>
                <span className="block leading-relaxed text-slate-600">{step.detail}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      {/* 出題分野と単元 */}
      <div className="space-y-3">
        <h4 className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
          <ListChecks className="text-teal-600" size={15} aria-hidden="true" />
          出題分野と単元・要点
        </h4>
        {content.domains.map((domain) => (
          <div key={domain.id} className="rounded-xl border border-gray-200 p-4 space-y-3">
            <div className="space-y-1">
              <h5 className="text-sm font-bold text-slate-900">
                分野{domain.number}：{domain.title}
              </h5>
              <p className="text-sm leading-relaxed text-slate-600">{domain.summary}</p>
            </div>
            {domain.topics.map((topic) => (
              <div key={topic.id} className="space-y-2 border-t border-dashed border-gray-200 pt-3">
                <p className="text-sm font-semibold text-slate-800">{topic.title}</p>
                <ul className="flex flex-wrap gap-1.5" aria-label="対象論点">
                  {topic.subjects.map((subject) => (
                    <li
                      key={subject}
                      className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600"
                    >
                      {subject}
                    </li>
                  ))}
                </ul>
                <ul className="space-y-1">
                  {topic.keyPoints.map((point) => (
                    <li
                      key={point}
                      className="flex min-w-0 items-start gap-2 text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 shrink-0 text-teal-600" size={14} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="flex items-start gap-2 rounded-lg bg-amber-50 px-3 py-2 text-sm leading-relaxed text-amber-900">
                  <Lightbulb className="mt-0.5 shrink-0" size={14} aria-hidden="true" />
                  <span>
                    <span className="font-semibold">試験のコツ：</span>
                    {topic.examTip}
                  </span>
                </p>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* 確認問題 */}
      {questionCount > 0 ? (
        <div className="space-y-3">
          <h4 className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
            <ListChecks className="text-teal-600" size={15} aria-hidden="true" />
            確認問題（自作・全{questionCount}問）
          </h4>
          <div className="grid gap-3 lg:grid-cols-2">
            {content.questions?.map((question, i) => (
              <StudyQuestionCard key={question.id} question={question} index={i} />
            ))}
          </div>
        </div>
      ) : null}

      {/* よくある誤解 */}
      {content.pitfalls && content.pitfalls.length > 0 ? (
        <div className="space-y-2">
          <h4 className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
            <TriangleAlert className="text-amber-500" size={15} aria-hidden="true" />
            よくある誤解
          </h4>
          <ul className="space-y-2">
            {content.pitfalls.map((pitfall) => (
              <li key={pitfall.id} className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 space-y-1 text-sm leading-relaxed">
                <p className="font-semibold text-slate-900">{pitfall.trap}</p>
                <p className="text-slate-700">{pitfall.whyWrong}</p>
                <p className="text-slate-700">
                  <span className="font-semibold">正しい押さえ方：</span>
                  {pitfall.correctApproach}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}

export default function ShikakuInfoPage() {
  return (
    <div className="flex-1 flex flex-col bg-slate-50/70 min-h-screen">
      <HeroBanner
        title="資格情報局"
        subtitle="法務・税務・財務・経理などの資格取得に向けた学習コンテンツと、実施団体の公式リンク集"
      />

      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* 工事中の誠実な注記（学習コンテンツは順次拡充中） */}
        <UnderConstructionAlert
          title="🚧 工事中（学習コンテンツを順次拡充中）"
          statusType="construction"
          message="各資格の公式リンク集に加え、資格ごとの学習コンテンツ（学習ステップと、出題範囲に基づく単元・要点）を全16資格に掲載しました。確認問題は主要5資格（日商簿記・宅建士・行政書士・FP技能士・ITパスポート）から掲載しています。対象資格の拡大と問題の拡充は順次行います。"
          prepDetails="確認問題の対象資格の拡大、分野別演習と用語フラッシュカードの追加"
          releaseDate="未定"
        />

        {/* 概要 */}
        <section aria-labelledby="shikaku-overview-heading" className="space-y-4">
          <h2
            id="shikaku-overview-heading"
            className="flex items-center gap-2 text-xl font-bold text-slate-900"
          >
            <GraduationCap className="text-teal-600" size={22} aria-hidden="true" />
            このページについて
          </h2>
          <p className="text-sm leading-relaxed text-slate-700">{shikakuOverview.summary}</p>
          <ul className="grid gap-2 lg:grid-cols-2">
            {shikakuOverview.keyPoints.map((point) => (
              <li
                key={point}
                className="flex min-w-0 items-start gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm"
              >
                <CheckCircle2 className="mt-0.5 shrink-0 text-teal-600" size={16} aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* カテゴリへのアンカーナビ */}
        <nav aria-label="資格カテゴリ" className="flex flex-wrap gap-2">
          {shikakuCategories.map((category) => {
            const Icon = categoryIcons[category.id] ?? BookOpen;
            return (
              <a
                key={category.id}
                href={`#category-${category.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-white px-4 py-2 text-sm font-medium text-teal-800 shadow-sm transition hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
              >
                <Icon size={15} aria-hidden="true" />
                {category.name}（{category.certifications.length}資格）
              </a>
            );
          })}
        </nav>

        {/* カテゴリ別 資格カード */}
        {shikakuCategories.map((category) => {
          const Icon = categoryIcons[category.id] ?? BookOpen;
          return (
            <section
              key={category.id}
              id={`category-${category.id}`}
              aria-labelledby={`category-${category.id}-heading`}
              className="space-y-4 scroll-mt-24"
            >
              <div className="space-y-1">
                <h2
                  id={`category-${category.id}-heading`}
                  className="flex items-center gap-2 text-xl font-bold text-slate-900"
                >
                  <Icon className="text-teal-600" size={22} aria-hidden="true" />
                  {category.name}
                </h2>
                <p className="text-sm text-slate-600">{category.tagline}</p>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                {category.certifications.map((cert) => (
                  <article
                    key={cert.id}
                    className="flex min-w-0 flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
                  >
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-slate-900">{cert.name}</h3>
                      <p className="text-xs text-slate-500">実施団体：{cert.organizer}</p>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-700">{cert.description}</p>
                    {cert.examTiming ? (
                      <p className="rounded-lg bg-teal-50 px-3 py-2 text-sm text-teal-900">
                        <span className="font-semibold">試験時期：</span>
                        {cert.examTiming}
                      </p>
                    ) : null}

                    {cert.examLinks.length > 0 ? (
                      <div className="space-y-1.5">
                        <h4 className="text-xs font-semibold tracking-wide text-slate-500">
                          試験情報
                        </h4>
                        <ExternalLinkList links={cert.examLinks} />
                      </div>
                    ) : null}

                    {cert.studyLinks.length > 0 ? (
                      <div className="space-y-1.5">
                        <h4 className="flex items-center gap-1 text-xs font-semibold tracking-wide text-slate-500">
                          <BookOpen size={13} aria-hidden="true" />
                          学習コンテンツ（公式）
                        </h4>
                        <ExternalLinkList links={cert.studyLinks} />
                      </div>
                    ) : null}

                    {cert.note ? (
                      <p className="text-xs leading-relaxed text-slate-500">※ {cert.note}</p>
                    ) : null}

                    {cert.relatedHub ? (
                      <p>
                        <Link
                          href={cert.relatedHub.href}
                          className="inline-flex items-center gap-1 text-sm font-medium text-teal-700 underline decoration-teal-300 underline-offset-2 transition hover:text-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 rounded"
                        >
                          {cert.relatedHub.label}
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      </p>
                    ) : null}

                    <p className="mt-auto">
                      <a
                        href={`#study-${cert.id}`}
                        className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
                      >
                        <BookOpen size={14} aria-hidden="true" />
                        学習コンテンツ（単元・要点）へ
                      </a>
                    </p>
                  </article>
                ))}
              </div>

              {/* 資格ごとの学習コンテンツ（AWS情報局と同じ形式: 学習ステップ/単元と要点/確認問題） */}
              <div className="space-y-4">
                {category.certifications.map((cert) => {
                  const study = shikakuStudyByCertId[cert.id];
                  return study ? (
                    <StudyContentBlock key={cert.id} certName={cert.name} content={study} />
                  ) : null;
                })}
              </div>
            </section>
          );
        })}

        {/* 既存の資格学習ハブへの案内 */}
        <section aria-labelledby="shikaku-related-heading" className="space-y-3">
          <h2 id="shikaku-related-heading" className="text-xl font-bold text-slate-900">
            IT系の資格学習ハブ
          </h2>
          <p className="text-sm text-slate-600">
            IT・クラウド系の資格については、AI Park 内の各情報局に演習問題つきの学習ハブがあります。
          </p>
          <ul className="flex flex-wrap gap-2">
            {relatedHubs.map((hub) => (
              <li key={hub.href}>
                <Link
                  href={hub.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-teal-300 hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
                >
                  {hub.label}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <p className="text-xs leading-relaxed text-slate-500">
          ※ 掲載リンクは 2026年11月29日に実測確認（HTTP
          200・ページタイトル確認）した各実施団体の公式ページです。試験日程・受験手続は年度によって変更されるため、受験前には必ず公式ページで最新情報をご確認ください。
        </p>
      </div>
    </div>
  );
}
