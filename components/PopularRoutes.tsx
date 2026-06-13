'use client';

import type { SearchQuery, TerminalId } from '@/lib/types';

const POPULAR: Array<{ from: TerminalId; to: TerminalId; label: string }> = [
  { from: 'sea', to: 'bbi', label: 'Seattle → Bainbridge' },
  { from: 'edm', to: 'kin', label: 'Edmonds → Kingston' },
  { from: 'muk', to: 'cli', label: 'Mukilteo → Clinton' },
  { from: 'ana', to: 'sjs', label: 'Anacortes → Friday Harbor' },
  { from: 'pto', to: 'cou', label: 'Port Townsend → Coupeville' },
  { from: 'fau', to: 'vas', label: 'Fauntleroy → Vashon' },
];

interface Props {
  date: string;
  onPick: (q: SearchQuery) => void;
}

export function PopularRoutes({ date, onPick }: Props) {
  return (
    <div className="mt-6">
      <div className="mb-2 text-xs font-medium uppercase tracking-wider text-ink-500">Popular routes</div>
      <div className="flex flex-wrap gap-2">
        {POPULAR.map((p) => (
          <button
            key={`${p.from}-${p.to}`}
            type="button"
            onClick={() => onPick({ from: p.from, to: p.to, date })}
            className="rounded-full border border-ink-300/70 bg-white/80 px-3 py-1.5 text-sm text-ink-700 shadow-sm ring-focus transition hover:border-sea-500 hover:text-sea-700"
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}
