"use client";

import { usePreferences } from "@/context/AppPreferencesContext";
import { getUiText } from "@/data/ui";

export function KeralaLiteraryMap() {
  const { lang } = usePreferences();
  const t = getUiText(lang).map;

  return (
    <figure className="border border-rule bg-linen/50 p-6 sm:p-8">
      <div className="flex items-baseline justify-between gap-4 mb-4 border-b border-rule pb-3">
        <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-vermilion font-medium">
          {t.eyebrow}
        </span>
        <span className="font-sans text-xs text-ink-subtle">{t.subtitle}</span>
      </div>

      <svg
        viewBox="0 0 640 280"
        className="w-full h-auto"
        role="img"
        aria-label="Schematic map showing Trikkandiyur in Tirur near the coast, the Bharathappuzha river flowing westward, and Chittoor Gurumadom near the Palakkad Gap."
      >
        {/* Subtle grid lines */}
        <line x1="0" y1="70" x2="640" y2="70" stroke="var(--color-rule)" strokeWidth="0.75" strokeDasharray="3 4" />
        <line x1="0" y1="140" x2="640" y2="140" stroke="var(--color-rule)" strokeWidth="0.75" strokeDasharray="3 4" />
        <line x1="0" y1="210" x2="640" y2="210" stroke="var(--color-rule)" strokeWidth="0.75" strokeDasharray="3 4" />
        <line x1="160" y1="0" x2="160" y2="280" stroke="var(--color-rule)" strokeWidth="0.75" strokeDasharray="3 4" />
        <line x1="320" y1="0" x2="320" y2="280" stroke="var(--color-rule)" strokeWidth="0.75" strokeDasharray="3 4" />
        <line x1="480" y1="0" x2="480" y2="280" stroke="var(--color-rule)" strokeWidth="0.75" strokeDasharray="3 4" />

        {/* Arabian Sea coast line */}
        <path
          d="M 105 18 C 118 75, 112 135, 130 190 C 140 222, 152 250, 165 272"
          fill="none"
          stroke="var(--color-rule-strong)"
          strokeWidth="1.5"
        />
        <text
          x="36"
          y="150"
          fill="var(--color-ink-subtle)"
          fontSize="10"
          letterSpacing="2"
          fontFamily="sans-serif"
          transform="rotate(-78 36 150)"
        >
          {t.sea}
        </text>

        {/* Western Ghats / Palakkad Gap */}
        <path
          d="M 520 18 C 512 65, 518 100, 505 125"
          fill="none"
          stroke="var(--color-rule-strong)"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <path
          d="M 505 168 C 518 205, 512 240, 524 270"
          fill="none"
          stroke="var(--color-rule-strong)"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <text
          x="536"
          y="78"
          fill="var(--color-ink-subtle)"
          fontSize="10"
          letterSpacing="1.5"
          fontFamily="sans-serif"
        >
          {t.ghats}
        </text>
        <text
          x="530"
          y="150"
          fill="var(--color-ochre)"
          fontSize="10"
          letterSpacing="1.2"
          fontFamily="sans-serif"
        >
          {t.gap}
        </text>
        <text
          x="530"
          y="164"
          fill="var(--color-ink-subtle)"
          fontSize="9"
          fontFamily="serif"
          fontStyle="italic"
        >
          {t.gapSub}
        </text>

        {/* Bharathappuzha / Nila / Sokanasini River */}
        <path
          d="M 492 152 C 430 148, 370 165, 310 158 C 250 152, 195 168, 126 176"
          fill="none"
          stroke="var(--color-ochre)"
          strokeWidth="1.5"
          strokeOpacity="0.65"
        />
        <text
          x="275"
          y="146"
          fill="var(--color-ochre)"
          fontSize="10"
          fontFamily="serif"
          fontStyle="italic"
        >
          {t.river}
        </text>

        {/* Tirur / Thunchan Parambu */}
        <circle cx="145" cy="96" r="5" fill="var(--color-vermilion)" />
        <circle cx="145" cy="96" r="9" fill="none" stroke="var(--color-vermilion)" strokeWidth="0.9" />
        <text x="162" y="92" fill="var(--color-ink)" fontSize="13" fontWeight="600" fontFamily="serif">
          {t.tirurTitle}
        </text>
        <text x="162" y="108" fill="var(--color-ink-muted)" fontSize="10.5" fontFamily="sans-serif">
          {t.tirurSub}
        </text>

        {/* Chittoor Gurumadom */}
        <circle cx="484" cy="152" r="5" fill="var(--color-vermilion)" />
        <circle cx="484" cy="152" r="9" fill="none" stroke="var(--color-vermilion)" strokeWidth="0.9" />
        <text x="415" y="192" fill="var(--color-ink)" fontSize="13" fontWeight="600" fontFamily="serif" textAnchor="middle">
          {t.chittoorTitle}
        </text>
        <text x="415" y="207" fill="var(--color-ink-muted)" fontSize="10.5" fontFamily="sans-serif" textAnchor="middle">
          {t.chittoorSub}
        </text>

        {/* Journey arc */}
        <path
          d="M 155 96 Q 320 62 474 146"
          fill="none"
          stroke="var(--color-vermilion)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
      </svg>

      <figcaption className="mt-4 text-xs leading-relaxed text-ink-muted font-sans">
        {t.caption}
      </figcaption>
    </figure>
  );
}
