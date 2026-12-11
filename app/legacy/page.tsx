"use client";

import Link from "next/link";
import { ArchivalDivider } from "@/components/ArchivalOrnament";
import { GLOSSARY, LEGACY_PILLARS } from "@/data/legacy";
import { GLOSSARY_ML, LEGACY_PILLARS_ML } from "@/data/mlContent";
import { usePreferences } from "@/context/AppPreferencesContext";
import { getUiText } from "@/data/ui";

export default function LegacyPage() {
  const { lang } = usePreferences();
  const t = getUiText(lang).legacy;
  const pillars = lang === "ml" ? LEGACY_PILLARS_ML : LEGACY_PILLARS;
  const glossary = lang === "ml" ? GLOSSARY_ML : GLOSSARY;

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

      <section className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
        {pillars.map((pillar, idx) => (
          <div
            key={pillar.title}
            className="border border-rule bg-paper p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-3 mb-4">
                <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-vermilion font-medium">
                  {t.pillarPrefix} 0{idx + 1}
                </span>
                <span
                  className="font-malayalam text-base text-ink-muted"
                  lang="ml"
                >
                  {pillar.malayalamTerm}
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                {pillar.title}
              </h2>
              <p className="font-sans text-xs italic text-ink-subtle mt-1">
                {pillar.transliteration}
              </p>
              <p className="mt-4 text-base text-ink/90 leading-relaxed">
                {pillar.description}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-rule">
              <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-ochre font-medium">
                {t.impactHeading}
              </p>
              <p className="mt-1 text-sm text-ink-muted leading-relaxed">
                {pillar.impact}
              </p>
            </div>
          </div>
        ))}
      </section>

      <ArchivalDivider label={t.scriptDivider} />

      <section className="max-w-4xl">
        <h2 className="font-display text-3xl font-semibold text-ink">
          {t.scriptTitle}
        </h2>
        <p className="mt-3 text-base text-ink-muted leading-relaxed">
          {t.scriptIntro}
        </p>

        <div className="mt-7 overflow-x-auto border border-rule">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-linen border-b border-rule font-sans text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
                <th className="py-3.5 px-5 font-medium">{t.tableHeaders[0]}</th>
                <th className="py-3.5 px-5 font-medium">{t.tableHeaders[1]}</th>
                <th className="py-3.5 px-5 font-medium text-vermilion">
                  {t.tableHeaders[2]}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule text-sm">
              {t.tableRows.map((row) => (
                <tr key={row[0]}>
                  <td className="py-4 px-5 font-medium text-ink">{row[0]}</td>
                  <td className="py-4 px-5 text-ink-muted">{row[1]}</td>
                  <td className="py-4 px-5 text-ink">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ArchivalDivider label={t.glossaryDivider} />

      <section id="glossary" className="scroll-mt-28">
        <div className="max-w-2xl mb-8">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
            {t.glossaryTitle}
          </h2>
          <p className="mt-2 text-base text-ink-muted">{t.glossaryIntro}</p>
        </div>

        <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 border-t border-rule pt-8">
          {glossary.map((entry) => (
            <div key={entry.term} className="pb-6 border-b border-rule">
              <dt className="flex items-baseline justify-between gap-3">
                <span className="font-display text-2xl font-semibold text-ink">
                  {entry.term}
                </span>
                {entry.malayalam && (
                  <span
                    className="font-malayalam text-base text-vermilion"
                    lang="ml"
                  >
                    {entry.malayalam}
                  </span>
                )}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-ink-muted">
                {entry.definition}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-14 pt-8 border-t border-rule flex flex-wrap justify-between items-center gap-4">
        <Link
          href="/works"
          className="font-sans text-xs uppercase tracking-[0.14em] text-ink-muted hover:text-ink"
        >
          {t.prevWorks}
        </Link>
        <Link
          href="/sources"
          className="font-sans text-xs uppercase tracking-[0.14em] bg-ink text-paper px-6 py-3 hover:bg-vermilion transition-colors"
        >
          {t.nextSources}
        </Link>
      </div>
    </div>
  );
}
