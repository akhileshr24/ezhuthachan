"use client";

import Link from "next/link";
import { ArchivalDivider } from "@/components/ArchivalOrnament";
import { SCHOLARLY_SOURCES } from "@/data/sources";
import { SCHOLARLY_SOURCES_ML } from "@/data/mlContent";
import { usePreferences } from "@/context/AppPreferencesContext";
import { getUiText } from "@/data/ui";

export default function SourcesPage() {
  const { lang } = usePreferences();
  const t = getUiText(lang).sources;
  const sources = lang === "ml" ? SCHOLARLY_SOURCES_ML : SCHOLARLY_SOURCES;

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

      <section className="mt-12 max-w-3xl border-l-2 border-ochre bg-linen/60 px-6 py-5">
        <h2 className="font-sans text-[11px] uppercase tracking-[0.16em] text-ochre font-medium">
          {t.methodHeading}
        </h2>
        <p className="mt-2 text-base text-ink/90 leading-relaxed">
          {t.methodBody}
        </p>
      </section>

      <ArchivalDivider label={t.bibDivider} />

      <section className="max-w-4xl">
        <h2 className="font-display text-3xl font-semibold text-ink mb-8">
          {t.bibTitle}
        </h2>
        <ul className="divide-y divide-rule border-t border-b border-rule">
          {sources.map((source) => (
            <li key={source.title} className="py-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-sans text-xs uppercase tracking-[0.14em] text-vermilion font-medium">
                  {source.author}
                </p>
                <p className="font-sans text-xs text-ink-subtle">
                  {source.publication}
                </p>
              </div>
              <h3 className="font-display text-2xl font-semibold text-ink mt-1">
                {source.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {source.note}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-14 pt-8 border-t border-rule flex flex-wrap justify-between items-center gap-4">
        <Link
          href="/legacy"
          className="font-sans text-xs uppercase tracking-[0.14em] text-ink-muted hover:text-ink"
        >
          {t.prevLegacy}
        </Link>
        <Link
          href="/"
          className="font-sans text-xs uppercase tracking-[0.14em] bg-ink text-paper px-6 py-3 hover:bg-vermilion transition-colors"
        >
          {t.returnOverview}
        </Link>
      </div>
    </div>
  );
}
