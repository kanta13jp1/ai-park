import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ExternalLink,
  FileText,
  GraduationCap,
  PiggyBank,
  Scale,
  Sparkles,
} from "lucide-react";
import HeroBanner from "@/components/HeroBanner";
import UnderConstructionAlert from "@/components/UnderConstructionAlert";
import {
  shikakuCategories,
  shikakuOverview,
  type ShikakuLink,
} from "@/data/shikaku-info";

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

export default function ShikakuInfoPage() {
  return (
    <div className="flex-1 flex flex-col bg-slate-50/70 min-h-screen">
      <HeroBanner
        title="資格情報局"
        subtitle="法務・税務・財務・経理などの資格取得に向けた学習コンテンツと、実施団体の公式リンク集"
      />

      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* 工事中の誠実な注記（学習コンテンツは順次追加予定） */}
        <UnderConstructionAlert
          title="🚧 工事中（公式リンク集を公開中）"
          statusType="construction"
          message="資格取得の学習コンテンツを集める場所として開設しました。現在は各資格の公式リンク集（試験情報・過去問題・サンプル問題・出題範囲）を公開中です。資格ごとの学習コンテンツは順次追加していきます。"
          prepDetails="学習コンテンツ（解説・演習・学習の進め方）を順次追加予定"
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
                  </article>
                ))}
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
