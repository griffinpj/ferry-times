'use client';

interface Props {
  onClick: () => void;
  disabled?: boolean;
}

export function SwapButton({ onClick, disabled }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label="Swap origin and destination"
      className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink-300/70 bg-white text-ink-700 shadow-sm ring-focus transition hover:rotate-180 hover:border-sea-500 hover:text-sea-600 disabled:opacity-50 disabled:hover:rotate-0"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 4v16" />
        <path d="m3 8 4-4 4 4" />
        <path d="M17 20V4" />
        <path d="m21 16-4 4-4-4" />
      </svg>
    </button>
  );
}
