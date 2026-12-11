"use client";

import Link from "next/link";
import { ArchivalDivider } from "@/components/ArchivalOrnament";
import { MAJOR_WORKS } from "@/data/works";
import { MAJOR_WORKS_ML } from "@/data/mlContent";
import { usePreferences } from "@/context/AppPreferencesContext";
import { getUiText } from "@/data/ui";

export default function WorksPage() {
  const { lang } = usePreferences();
  const t = getUiText(lang).works;
  const works = lang === "ml" ? MAJOR_WORKS_ML : MAJOR_WORKS;

  return (
    <div className="mx-auto max-w-5xl px-6 sm:px-8 py-14 sm:py-20">
      <header className="max-w-3xl border-b border-rule pb-10">
        <p className="font-sans text-xs uppercase tracking-[0.18em] text-vermilion font-medium mb-3">
          {t.eyebrow}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-ink">
          {t.title}
        </h1>
        <p className="mt-4 text-lg text-ink-muted leading-relaxed">{t.intro}</p>
      </header>

      <nav
        aria-label="Works Index"
        className="mt-8 pb-8 border-b border-rule flex flex-wrap gap-x-6 gap-y-2"
      >
        {works.map((work) => (
          <a
            key={work.slug}
            href={`#${work.slug}`}
            className="font-sans text-xs uppercase tracking-[0.12em] text-ink-muted hover:text-vermilion transition-colors"
          >
            {work.title}
          </a>
        ))}
      </nav>

      <div className="mt-14 space-y-20">
        {works.map((work, index) => (
          <article
            key={work.slug}
            id={work.slug}
            className="scroll-mt-28 border-b border-rule pb-16 last:border-b-0"
          >
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-vermilion font-medium">
                0{index + 1} &middot; {work.category}
              </span>
              <span className="text-rule-strong">&bull;</span>
              <span className="font-sans text-xs text-ink-subtle">
                {work.metre}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-8">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
                  {work.title}
                </h2>
                <p
                  className={`text-xl text-ink-muted mt-1 ${
                    lang === "en" ? "font-malayalam" : "font-display"
                  }`}
                >
                  {work.malayalamTitle}
                </p>

                <p className="mt-5 text-ink/90 leading-relaxed">
                  {work.summary}
                </p>

                <div className="mt-6">
                  <h3 className="font-sans text-[11px] uppercase tracking-[0.15em] text-ink-subtle mb-2">
                    {t.significanceHeading}
                  </h3>
                  <p className="text-ink/90 leading-relaxed">
                    {work.significance}
                  </p>
                </div>
              </div>

              <aside className="lg:col-span-4 border border-rule bg-linen/55 p-6">
                <p className="font-sans text-[11px] uppercase tracking-[0.15em] text-ink-subtle">
                  {t.sourceHeading}
                </p>
                <p className="mt-1 text-sm font-medium text-ink pb-4 border-b border-rule">
                  {work.sourceTradition}
                </p>

                <p className="font-sans text-[11px] uppercase tracking-[0.15em] text-ink-subtle mt-4 mb-2.5">
                  {t.themesHeading}
                </p>
                <ul className="space-y-2 text-sm text-ink-muted">
                  {work.keyThemes.map((theme) => (
                    <li key={theme} className="flex items-start gap-2">
                      <span className="text-vermilion mt-0.5">&mdash;</span>
                      <span>{theme}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>

            {work.excerpt && (
              <div className="mt-8 border border-rule bg-linen/35 p-6 sm:p-8">
                <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-ochre font-medium mb-4">
                  {t.excerptHeading}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <p
                      className="font-malayalam text-lg sm:text-xl leading-relaxed text-ink whitespace-pre-line"
                      lang="ml"
                    >
                      {work.excerpt.malayalam}
                    </p>
                    <p className="mt-2.5 text-sm italic text-ink-muted whitespace-pre-line">
                      {work.excerpt.transliteration}
                    </p>
                  </div>
                  <div className="md:border-l md:border-rule md:pl-8">
                    <blockquote className="text-base sm:text-lg leading-relaxed text-ink whitespace-pre-line">
                      &ldquo;{work.excerpt.english}&rdquo;
                    </blockquote>
                    <p className="mt-2.5 font-sans text-xs text-ink-subtle">
                      {work.excerpt.context}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>

      <ArchivalDivider />

      <div className="flex flex-wrap justify-between items-center gap-4">
        <Link
          href="/biography"
          className="font-sans text-xs uppercase tracking-[0.14em] text-ink-muted hover:text-ink"
        >
          {t.prevBio}
        </Link>
        <Link
          href="/legacy"
          className="font-sans text-xs uppercase tracking-[0.14em] bg-ink text-paper px-6 py-3 hover:bg-vermilion transition-colors"
        >
          {t.nextLegacy}
        </Link>
      </div>
    </div>
  );
}
