'use client';

import { useEffect, useMemo, useState } from 'react';
import { TerminalCombo } from './TerminalCombo';
import { SwapButton } from './SwapButton';
import { DateField } from './DateField';
import { destinationsFrom, originsFor } from '@/lib/schedule';
import { TERMINALS } from '@/lib/terminals';
import type { SearchQuery, TerminalId } from '@/lib/types';

const TERMINAL_IDS = TERMINALS.map((t) => t.id);

interface Props {
  query: SearchQuery;
  onChange: (q: SearchQuery) => void;
  onSearch: (q?: SearchQuery) => void;
  minDate: string;
}

export function SearchBar({ query, onChange, onSearch, minDate }: Props) {
  const set = (patch: Partial<SearchQuery>) => onChange({ ...query, ...patch });

  const [liveReachable, setLiveReachable] = useState<TerminalId[] | null>(null);

  useEffect(() => {
    if (!query.from || !query.date) { setLiveReachable(null); return; }
    let cancelled = false;
    const params = new URLSearchParams({ from: query.from, date: query.date });
    fetch(`/api/destinations?${params}`)
      .then((r) => r.json())
      .then((d) => { if (!cancelled) setLiveReachable(d.destinations ?? null); })
      .catch(() => { if (!cancelled) setLiveReachable(null); });
    return () => { cancelled = true; };
  }, [query.from, query.date]);

  const disabledTo = useMemo<TerminalId[]>(() => {
    if (!query.from) return [];
    const reachable = new Set<string>(
      liveReachable ?? destinationsFrom(query.from as TerminalId),
    );
    return TERMINAL_IDS.filter((id) => !reachable.has(id));
  }, [query.from, liveReachable]);

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); onSearch(); }}
      className="glass relative z-20 rounded-2xl border border-white/70 shadow-pop ring-1 ring-ink-300/40"
    >
      <div className="flex flex-col items-stretch gap-1 p-1 sm:flex-row sm:items-center">
        <TerminalCombo
          label="From"
          value={query.from}
          onChange={(id: TerminalId) => {
            const reachable = new Set<string>(destinationsFrom(id));
            set({ from: id, to: query.to && reachable.has(query.to) ? query.to : '' });
          }}
          excludeId={query.to}
          placeholder="Departure terminal"
        />
        <div className="flex justify-center py-2 sm:py-0">
          <SwapButton
            onClick={() => {
              const swapped: SearchQuery = { ...query, from: query.to, to: query.from };
              onChange(swapped);
              if (swapped.from && swapped.to) onSearch(swapped);
            }}
            disabled={!query.from && !query.to}
          />
        </div>
        <TerminalCombo
          label="To"
          value={query.to}
          onChange={(id: TerminalId) => {
            const origins = new Set<string>(originsFor(id));
            set({ to: id, from: query.from && origins.has(query.from) ? query.from : '' });
          }}
          excludeId={query.from}
          disabledIds={disabledTo}
          placeholder="Arrival terminal"
        />
        <div className="hidden h-12 w-px bg-ink-300/60 sm:block" />
        <DateField value={query.date} min={minDate} onChange={(d) => set({ date: d })} />
        <button
          type="submit"
          className="mx-1 my-1 inline-flex items-center justify-center rounded-xl bg-sea-600 px-6 py-3 text-sm font-semibold text-white shadow-card ring-focus transition hover:bg-sea-700 active:translate-y-px"
        >
          Search
        </button>
      </div>
    </form>
  );
}
