'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { TERMINALS } from '@/lib/terminals';
import type { TerminalId } from '@/lib/types';

interface Props {
  label: string;
  value: TerminalId | '';
  onChange: (id: TerminalId) => void;
  excludeId?: TerminalId | '';
  /** Greyed-out (still visible) — e.g. no direct service for current pair/date. */
  disabledIds?: TerminalId[];
  placeholder?: string;
}

export function TerminalCombo({ label, value, onChange, excludeId, disabledIds, placeholder }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);
  const disabled = useMemo(() => new Set<string>(disabledIds ?? []), [disabledIds]);

  // Close on outside click + Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const options = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TERMINALS
      .filter((t) => t.id !== excludeId)
      .filter((t) => !q || t.name.toLowerCase().includes(q) || t.city.toLowerCase().includes(q))
      .sort((a, b) => Number(disabled.has(a.id)) - Number(disabled.has(b.id)));
  }, [query, excludeId, disabled]);

  const selected = TERMINALS.find((t) => t.id === value);

  return (
    <div ref={rootRef} className="relative flex-1">
      <label className="block px-4 pt-3 text-[11px] font-medium uppercase tracking-wider text-ink-500">
        {label}
      </label>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full truncate px-4 pb-3 pt-0.5 text-left text-base font-medium text-ink-900 ring-focus"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        {selected ? selected.name : <span className="text-ink-500">{placeholder ?? 'Select a terminal'}</span>}
      </button>

      {open && (
        <div className="absolute left-2 right-2 top-full z-40 mt-1 overflow-hidden rounded-xl border border-ink-300/60 bg-white shadow-pop">
          <div className="border-b border-ink-300/60 p-2">
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search terminals…"
              className="w-full rounded-md bg-sand-50 px-3 py-2 text-sm ring-focus"
            />
          </div>
          <ul role="listbox" className="max-h-72 overflow-y-auto py-1">
            {options.map((t) => {
              const isDisabled = disabled.has(t.id);
              return (
                <li key={t.id}>
                  <button
                    type="button"
                    disabled={isDisabled}
                    onClick={() => { onChange(t.id); setOpen(false); setQuery(''); }}
                    className={`flex w-full items-center justify-between gap-3 px-4 py-2 text-left ${
                      isDisabled ? 'cursor-not-allowed text-ink-300' : 'hover:bg-sea-50'
                    }`}
                    title={isDisabled ? 'No direct service for selected pair/date' : undefined}
                  >
                    <span className="font-medium">{t.name}</span>
                    <span className={`text-xs ${isDisabled ? 'text-ink-300' : 'text-ink-500'}`}>
                      {isDisabled ? 'no service' : t.city}
                    </span>
                  </button>
                </li>
              );
            })}
            {options.length === 0 && (
              <li className="px-4 py-3 text-sm text-ink-500">No matches</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
