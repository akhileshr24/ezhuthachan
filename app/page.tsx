"use client";

import Link from "next/link";
import { ArchivalDivider, PalmLeafMotif } from "@/components/ArchivalOrnament";
import { KeralaLiteraryMap } from "@/components/KeralaLiteraryMap";
import { KEY_FACTS } from "@/data/biography";
import { MAJOR_WORKS } from "@/data/works";
import { KEY_FACTS_ML, MAJOR_WORKS_ML } from "@/data/mlContent";
import { usePreferences } from "@/context/AppPreferencesContext";
import { getUiText } from "@/data/ui";

const EZHU_PORTRAIT_URL =
  "https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F3.bp.blogspot.com%2F-4yrKosG7TdM%2FTfeXY3df2KI%2FAAAAAAAADd8%2FUjFlbE3nykU%2Fs1600%2Fezhuthachan-1.jpg&f=1&nofb=1&ipt=71f072b017ca3ee939dc94c69e4e8f441bce0e134fbb2bb31f82bb1d01dbf43a&ipo=images";

export default function HomePage() {
  const { lang } = usePreferences();
  const t = getUiText(lang).home;
  const facts = lang === "ml" ? KEY_FACTS_ML : KEY_FACTS;
  const ramayanam = lang === "ml" ? MAJOR_WORKS_ML[0] : MAJOR_WORKS[0];

  return (
    <div className="mx-auto max-w-5xl px-6 sm:px-8 py-14 sm:py-20">
      {/* Editorial Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7">
          <p className="font-sans text-xs uppercase tracking-[0.18em] text-vermilion font-medium mb-4">
            {t.eyebrow}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight text-ink leading-[1.12]">
            {t.h1}
          </h1>
          <p
            className={`text-xl sm:text-2xl text-ink-muted mt-3 ${
              lang === "en" ? "font-malayalam" : "font-display"
            }`}
          >
            {t.secondaryName}
          </p>

          <p className="mt-7 text-lg sm:text-xl leading-[1.7] text-ink/90">
            {t.leadPrefix}
            <em className="italic">{t.leadEmphasis}</em>
            {t.leadSuffix}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              href="/biography"
              className="font-sans text-xs uppercase tracking-[0.14em] bg-ink text-paper px-6 py-3 hover:bg-vermilion transition-colors"
            >
              {t.ctaBio}
            </Link>
            <Link
              href="/works"
              className="font-sans text-xs uppercase tracking-[0.14em] text-ink border border-rule-strong px-6 py-3 hover:border-ink transition-colors"
            >
              {t.ctaWorks}
            </Link>
          </div>
        </div>

        <figure className="lg:col-span-5 max-w-sm lg:max-w-none mx-auto w-full">
          <div className="border border-rule bg-linen/60 p-2.5">
            <img
              src={EZHU_PORTRAIT_URL}
              alt={t.portraitAlt}
              className="w-full h-auto aspect-[4/5] object-cover object-top block"
            />
          </div>
          <figcaption className="mt-2.5 font-sans text-xs text-ink-subtle text-center">
            {t.portraitCaption}
          </figcaption>
        </figure>
      </section>

      <div className="mt-12">
        <PalmLeafMotif />
      </div>

      <ArchivalDivider label={t.dividerGlance} />

      {/* Two-Column Editorial Intro + Key Facts Ledger */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 space-y-5">
          <h2 className="font-display text-3xl font-semibold text-ink">
            {t.whyHeading}
          </h2>
          <p className="drop-cap text-ink/90">{t.whyP1}</p>
          <p className="text-ink/90">
            {t.whyP2Before}
            <em>{t.whyP2Ramayana}</em>
            {t.whyP2Mid}
            <em>{t.whyP2Mahabharata}</em>
            {t.whyP2After}
            <strong className="font-semibold">{t.whyP2Strong}</strong>
            {t.whyP2End}
          </p>
        </div>

        <aside className="lg:col-span-5 border border-rule bg-linen/60 p-6 sm:p-7">
          <h3 className="font-sans text-[11px] uppercase tracking-[0.16em] text-vermilion font-medium pb-3 border-b border-rule">
            {t.ledgerHeading}
          </h3>
          <dl className="divide-y divide-rule mt-2">
            {facts.map((fact) => (
              <div key={fact.label} className="py-3">
                <dt className="font-sans text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                  {fact.label}
                </dt>
                <dd className="mt-0.5 text-base font-medium text-ink">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <ArchivalDivider label={t.dividerInvocation} />

      {/* Featured Verse Excerpt */}
      {ramayanam.excerpt && (
        <section className="border-y border-rule py-10 sm:py-12 bg-linen/35 px-6 sm:px-10">
          <div className="max-w-3xl mx-auto">
            <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-ochre font-medium mb-5">
              {t.fromRamayanam}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div>
                <p
                  className="font-malayalam text-xl sm:text-2xl leading-relaxed text-ink whitespace-pre-line"
                  lang="ml"
                >
                  {ramayanam.excerpt.malayalam}
                </p>
                <p className="mt-3 text-sm italic text-ink-muted whitespace-pre-line">
                  {ramayanam.excerpt.transliteration}
                </p>
              </div>
              <div className="md:border-l md:border-rule md:pl-8">
                <blockquote className="text-lg sm:text-xl leading-relaxed text-ink whitespace-pre-line">
                  &ldquo;{ramayanam.excerpt.english}&rdquo;
                </blockquote>
                <p className="mt-3 font-sans text-xs text-ink-subtle leading-relaxed">
                  {ramayanam.excerpt.context}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Geographic Map */}
      <section className="mt-16">
        <KeralaLiteraryMap />
      </section>

      <ArchivalDivider label={t.dividerExplore} />

      {/* Navigation Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          href="/biography"
          className="group border border-rule p-7 hover:border-vermilion transition-colors flex flex-col justify-between bg-paper"
        >
          <div>
            <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-vermilion">
              {t.cards.part1}
            </span>
            <h3 className="font-display text-2xl font-semibold text-ink mt-2 group-hover:text-vermilion transition-colors">
              {t.cards.card1Title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {t.cards.card1Desc}
            </p>
          </div>
          <span className="mt-6 font-sans text-xs uppercase tracking-[0.14em] text-ink group-hover:text-vermilion">
            {t.cards.card1Cta}
          </span>
        </Link>

        <Link
          href="/works"
          className="group border border-rule p-7 hover:border-vermilion transition-colors flex flex-col justify-between bg-paper"
        >
          <div>
            <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-vermilion">
              {t.cards.part2}
            </span>
            <h3 className="font-display text-2xl font-semibold text-ink mt-2 group-hover:text-vermilion transition-colors">
              {t.cards.card2Title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {t.cards.card2Desc}
            </p>
          </div>
          <span className="mt-6 font-sans text-xs uppercase tracking-[0.14em] text-ink group-hover:text-vermilion">
            {t.cards.card2Cta}
          </span>
        </Link>

        <Link
          href="/legacy"
          className="group border border-rule p-7 hover:border-vermilion transition-colors flex flex-col justify-between bg-paper"
        >
          <div>
            <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-vermilion">
              {t.cards.part3}
            </span>
            <h3 className="font-display text-2xl font-semibold text-ink mt-2 group-hover:text-vermilion transition-colors">
              {t.cards.card3Title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {t.cards.card3Desc}
            </p>
          </div>
          <span className="mt-6 font-sans text-xs uppercase tracking-[0.14em] text-ink group-hover:text-vermilion">
            {t.cards.card3Cta}
          </span>
        </Link>
      </section>
    </div>
  );
}
