interface Props {
  remaining: number;
  onClick: () => void;
}

export function LoadMoreButton({ remaining, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative mx-auto mt-6 flex w-full max-w-sm items-center justify-center gap-3 overflow-hidden rounded-2xl border border-sea-500/60 bg-gradient-to-b from-sea-50 to-white px-5 py-3 text-sm font-semibold text-sea-700 shadow-card ring-focus transition hover:from-sea-100 hover:shadow-pop"
    >
      <FerryGlyph />
      <span>Load {Math.min(remaining, 8)} more sailings</span>
      <span className="rounded-full bg-sea-600/10 px-2 py-0.5 text-[11px] font-medium text-sea-700">
        {remaining} left
      </span>
      <Wake />
    </button>
  );
}

function FerryGlyph() {
  return (
    <svg
      width="28"
      height="20"
      viewBox="0 0 56 36"
      className="shrink-0 text-sea-600 transition-transform duration-500 group-hover:translate-x-1"
      aria-hidden
    >
      <path d="M6 22h44l-4 6H10z" fill="currentColor" opacity=".9" />
      <path d="M12 22V14h32v8z" fill="currentColor" opacity=".75" />
      <rect x="20" y="9" width="14" height="5" fill="currentColor" opacity=".9" />
      <rect x="38" y="6" width="3" height="8" fill="currentColor" opacity=".9" />
      <path d="M2 32c4-2 8-2 12 0s8 2 12 0 8-2 12 0 8 2 12 0 4-2 6 0" stroke="currentColor" strokeWidth="1.4" fill="none" opacity=".5" />
    </svg>
  );
}

function Wake() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-1 mx-auto h-1.5 max-w-[80%] rounded-full bg-[radial-gradient(closest-side,rgba(31,134,214,.4),transparent)] opacity-60 transition-opacity group-hover:opacity-100"
    />
  );
}
