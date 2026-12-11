"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { usePreferences } from "@/context/AppPreferencesContext";
import { getUiText } from "@/data/ui";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, lang, toggleTheme, setLang } = usePreferences();
  const t = getUiText(lang);

  const navItems = [
    { href: "/", label: t.nav.overview },
    { href: "/biography", label: t.nav.biography },
    { href: "/works", label: t.nav.works },
    { href: "/legacy", label: t.nav.legacy },
    { href: "/sources", label: t.nav.sources },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="border-b border-rule bg-paper/95 sticky top-0 z-40 backdrop-blur-xs">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link href="/" className="group flex flex-col min-w-0">
            <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-ink group-hover:text-vermilion transition-colors truncate">
              {t.siteTitle}
            </span>
            <span className="font-sans text-[11px] uppercase tracking-[0.14em] text-ink-muted truncate">
              {t.siteSubtitle}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`font-sans text-xs tracking-[0.1em] py-1 transition-colors border-b whitespace-nowrap ${
                    lang === "en" ? "uppercase" : ""
                  } ${
                    active
                      ? "text-vermilion border-vermilion font-medium"
                      : "text-ink-muted border-transparent hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Controls: Language + Theme + Mobile Menu */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* EN / മലയാളം Segmented Switch */}
            <div
              role="group"
              aria-label="Language toggle"
              className="inline-flex items-center border border-rule bg-linen/60 text-xs font-sans"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`px-2.5 py-1.5 transition-colors cursor-pointer ${
                  lang === "en"
                    ? "bg-ink text-paper font-medium"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("ml")}
                aria-pressed={lang === "ml"}
                className={`px-2.5 py-1.5 font-malayalam transition-colors cursor-pointer ${
                  lang === "ml"
                    ? "bg-ink text-paper font-medium"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                മലയാളം
              </button>
            </div>

            {/* Light / Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "light" ? t.nav.switchToDark : t.nav.switchToLight
              }
              title={
                theme === "light" ? t.nav.switchToDark : t.nav.switchToLight
              }
              className="border border-rule bg-linen/60 p-2 text-ink-muted hover:text-ink hover:border-rule-strong transition-colors cursor-pointer"
            >
              {theme === "light" ? (
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              ) : (
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2" />
                  <path d="M12 20v2" />
                  <path d="m4.93 4.93 1.41 1.41" />
                  <path d="m17.66 17.66 1.41 1.41" />
                  <path d="M2 12h2" />
                  <path d="M20 12h2" />
                  <path d="m6.34 17.66-1.41 1.41" />
                  <path d="m19.07 4.93-1.41 1.41" />
                </svg>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden font-sans text-xs uppercase tracking-[0.12em] text-ink border border-rule px-3 py-1.5 hover:border-ink-muted transition-colors cursor-pointer"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? t.nav.close : t.nav.menu}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav
            aria-label="Mobile"
            className="lg:hidden border-t border-rule py-4 flex flex-col gap-3"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`font-sans text-xs tracking-[0.12em] py-1.5 ${
                    lang === "en" ? "uppercase" : ""
                  } ${
                    active ? "text-vermilion font-medium" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
