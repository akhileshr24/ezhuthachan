export function ArchivalDivider({ label }: { label?: string }) {
  return (
    <div className="editorial-rule my-12" role="separator" aria-hidden={!label}>
      {label ? (
        <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-ink-subtle whitespace-nowrap">
          {label}
        </span>
      ) : (
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          className="text-ochre shrink-0"
          aria-hidden="true"
        >
          <path
            d="M9 1.5L11.2 6.8L16.5 9L11.2 11.2L9 16.5L6.8 11.2L1.5 9L6.8 6.8L9 1.5Z"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="9" cy="9" r="1.5" fill="currentColor" />
        </svg>
      )}
    </div>
  );
}

export function PalmLeafMotif() {
  return (
    <svg
      viewBox="0 0 320 64"
      fill="none"
      className="w-64 h-12 text-rule-strong"
      aria-hidden="true"
    >
      {/* Palm leaf manuscript outline */}
      <rect
        x="24"
        y="16"
        width="272"
        height="32"
        rx="6"
        stroke="currentColor"
        strokeWidth="1"
      />
      {/* Binding holes */}
      <circle cx="72" cy="32" r="3" stroke="var(--color-vermilion)" strokeWidth="1" />
      <circle cx="248" cy="32" r="3" stroke="var(--color-vermilion)" strokeWidth="1" />
      {/* Script lines */}
      <line x1="92" y1="26" x2="228" y2="26" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 2" />
      <line x1="92" y1="32" x2="216" y2="32" stroke="currentColor" strokeWidth="0.75" strokeDasharray="5 2" />
      <line x1="92" y1="38" x2="224" y2="38" stroke="currentColor" strokeWidth="0.75" strokeDasharray="4 2" />
    </svg>
  );
}
