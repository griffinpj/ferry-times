export function EmptyState() {
  return (
    <div className="mt-10 rounded-2xl border border-dashed border-ink-300 bg-white/60 p-10 text-center">
      <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-sea-50 text-sea-600">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 20c2.5-1.5 5-1.5 7.5 0s5 1.5 7.5 0 5-1.5 5 0" />
          <path d="M4 16V9l8-3 8 3v7" />
          <path d="M12 6V3" />
        </svg>
      </div>
      <h3 className="text-base font-semibold text-ink-900">No sailings on this route</h3>
      <p className="mt-1 text-sm text-ink-500">
        Pick a different terminal pair, or check the official WSF schedule.
      </p>
    </div>
  );
}
