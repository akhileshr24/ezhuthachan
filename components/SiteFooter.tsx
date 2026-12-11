"use client";

import Link from "next/link";
import { usePreferences } from "@/context/AppPreferencesContext";
import { getUiText } from "@/data/ui";

export function SiteFooter() {
  const { lang } = usePreferences();
  const t = getUiText(lang);

  return (
    <footer className="border-t border-rule bg-linen/60 mt-24">
      <div className="mx-auto max-w-5xl px-6 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold text-ink">
              {t.footer.fullName}
            </p>
            <p className="font-malayalam text-base text-ink-muted mt-1">
              {t.footer.mlName}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted max-w-sm">
              {t.footer.about}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-[11px] uppercase tracking-[0.16em] text-ink-subtle mb-3">
              {t.footer.sectionsHeading}
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-ink-muted hover:text-vermilion transition-colors">
                  {t.footer.sectionLinks.overview}
                </Link>
              </li>
              <li>
                <Link href="/biography" className="text-ink-muted hover:text-vermilion transition-colors">
                  {t.footer.sectionLinks.biography}
                </Link>
              </li>
              <li>
                <Link href="/works" className="text-ink-muted hover:text-vermilion transition-colors">
                  {t.footer.sectionLinks.works}
                </Link>
              </li>
              <li>
                <Link href="/legacy" className="text-ink-muted hover:text-vermilion transition-colors">
                  {t.footer.sectionLinks.legacy}
                </Link>
              </li>
              <li>
                <Link href="/sources" className="text-ink-muted hover:text-vermilion transition-colors">
                  {t.footer.sectionLinks.sources}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-sans text-[11px] uppercase tracking-[0.16em] text-ink-subtle mb-3">
              {t.footer.landmarksHeading}
            </h2>
            <ul className="space-y-2.5 text-sm text-ink-muted">
              <li>
                <span className="text-ink font-medium">{t.footer.thunchanName}</span>
                <br />
                {t.footer.thunchanDesc}
              </li>
              <li>
                <span className="text-ink font-medium">{t.footer.chittoorName}</span>
                <br />
                {t.footer.chittoorDesc}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-rule flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 font-sans text-xs text-ink-subtle">
          <p>{t.footer.colophonLeft}</p>
          <p>{t.footer.colophonRight}</p>
        </div>
      </div>
    </footer>
  );
}
