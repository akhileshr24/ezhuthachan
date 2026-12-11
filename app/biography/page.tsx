"use client";

import Link from "next/link";
import { ArchivalDivider } from "@/components/ArchivalOrnament";
import { BIOGRAPHY_CHAPTERS, TIMELINE_EVENTS } from "@/data/biography";
import { BIOGRAPHY_CHAPTERS_ML, TIMELINE_EVENTS_ML } from "@/data/mlContent";
import { usePreferences } from "@/context/AppPreferencesContext";
import { getUiText } from "@/data/ui";

export default function BiographyPage() {
  const { lang } = usePreferences();
  const t = getUiText(lang).biography;
  const chapters = lang === "ml" ? BIOGRAPHY_CHAPTERS_ML : BIOGRAPHY_CHAPTERS;
  const timeline = lang === "ml" ? TIMELINE_EVENTS_ML : TIMELINE_EVENTS;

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

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <aside className="lg:col-span-4 lg:sticky lg:top-28 border border-rule bg-linen/50 p-6">
          <h2 className="font-sans text-[11px] uppercase tracking-[0.16em] text-ink-subtle mb-4">
            {t.chaptersHeading}
          </h2>
          <ol className="space-y-3">
            {chapters.map((chapter) => (
              <li key={chapter.id}>
                <a
                  href={`#${chapter.id}`}
                  className="group flex items-baseline gap-3 text-sm text-ink-muted hover:text-vermilion transition-colors"
                >
                  <span className="font-sans text-xs text-vermilion font-medium w-5 shrink-0">
                    {chapter.number}.
                  </span>
                  <span className="group-hover:underline underline-offset-4">
                    {chapter.title}
                  </span>
                </a>
              </li>
            ))}
            <li className="pt-2 border-t border-rule">
              <a
                href="#timeline"
                className="group flex items-baseline gap-3 text-sm text-ink font-medium hover:text-vermilion transition-colors"
              >
                <span className="font-sans text-xs text-ochre w-5 shrink-0">
                  &bull;
                </span>
                <span className="group-hover:underline underline-offset-4">
                  {t.timelineLink}
                </span>
              </a>
            </li>
          </ol>
        </aside>

        <article className="lg:col-span-8 space-y-16 max-w-[68ch]">
          {chapters.map((chapter) => (
            <section key={chapter.id} id={chapter.id} className="scroll-mt-28">
              <div className="mb-5">
                <span className="font-sans text-xs uppercase tracking-[0.16em] text-vermilion font-medium">
                  {t.chapterPrefix} {chapter.number}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink mt-1">
                  {chapter.title}
                </h2>
                <p className="text-base italic text-ink-muted mt-1">
                  {chapter.subtitle}
                </p>
              </div>

              <div className="space-y-5">
                {chapter.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0 ? "drop-cap text-ink/90" : "text-ink/90"
                    }
                  >
                    {para}
                  </p>
                ))}
              </div>

              {chapter.callout && (
                <aside className="mt-7 border-l-2 border-vermilion bg-linen/60 px-6 py-4">
                  <p className="font-sans text-[11px] uppercase tracking-[0.15em] text-vermilion font-medium">
                    {chapter.callout.label}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {chapter.callout.text}
                  </p>
                </aside>
              )}
            </section>
          ))}
        </article>
      </div>

      <ArchivalDivider label={t.chronologyDivider} />

      <section id="timeline" className="scroll-mt-28">
        <div className="max-w-2xl mb-10">
          <p className="font-sans text-xs uppercase tracking-[0.16em] text-vermilion font-medium">
            {t.timelineEyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink mt-1">
            {t.timelineTitle}
          </h2>
          <p className="mt-2 text-base text-ink-muted">{t.timelineIntro}</p>
        </div>

        <div className="relative border-l border-rule-strong ml-3 sm:ml-4 space-y-10 pl-8 sm:pl-10">
          {timeline.map((event, index) => (
            <div key={index} className="relative">
              <span
                className="absolute -left-[39px] sm:-left-[47px] top-1.5 h-3 w-3 rounded-full border-2 border-vermilion bg-paper"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="font-sans text-xs uppercase tracking-[0.14em] text-vermilion font-medium">
                  {event.era}
                </span>
                <span className="font-sans text-xs text-ink-subtle">
                  {event.location}
                </span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-ink mt-1">
                {event.title}
              </h3>
              <p className="mt-2 text-base text-ink/90 max-w-2xl">
                {event.summary}
              </p>
              <p className="mt-2 font-sans text-xs leading-relaxed text-ink-muted bg-linen/70 border border-rule px-4 py-2.5 max-w-2xl">
                <strong className="font-medium text-ink">
                  {t.historicalNoteLabel}
                </strong>{" "}
                {event.historicalNote}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-rule flex flex-wrap justify-between items-center gap-4">
          <Link
            href="/"
            className="font-sans text-xs uppercase tracking-[0.14em] text-ink-muted hover:text-ink"
          >
            {t.backOverview}
          </Link>
          <Link
            href="/works"
            className="font-sans text-xs uppercase tracking-[0.14em] bg-ink text-paper px-6 py-3 hover:bg-vermilion transition-colors"
          >
            {t.nextWorks}
          </Link>
        </div>
      </section>
    </div>
  );
}
