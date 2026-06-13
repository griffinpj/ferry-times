'use client';

import { useEffect, useMemo, useState } from 'react';
import { SailingCard } from './SailingCard';
import { EmptyState } from './EmptyState';
import { LoadMoreButton } from './LoadMoreButton';
import { splitByTime } from '@/lib/search';
import { fmtDate } from '@/lib/format';
import type { Sailing } from '@/lib/types';

const INITIAL = 8;
const PAGE = 8;

interface Props {
  sailings: Sailing[];
  isToday: boolean;
}

export function ResultsList({ sailings, isToday }: Props) {
  const [showPast, setShowPast] = useState(false);
  const [visible, setVisible] = useState(INITIAL);
  const { upcoming, past } = useMemo(() => splitByTime(sailings), [sailings]);

  // Reset pagination whenever the result set changes
  useEffect(() => { setVisible(INITIAL); }, [sailings]);

  if (sailings.length === 0) return <EmptyState />;

  const headerDate = sailings[0] ? fmtDate(sailings[0].departISO) : '';
  const primary = isToday ? upcoming : sailings;
  const shown = primary.slice(0, visible);
  const remaining = primary.length - shown.length;

  return (
    <section aria-labelledby="results-heading" className="mt-6">
      <div className="fade-in mb-3 flex items-baseline justify-between">
        <h2 id="results-heading" className="text-sm font-semibold uppercase tracking-wider text-ink-500">
          {primary.length} sailing{primary.length === 1 ? '' : 's'}
          {isToday ? ' upcoming' : ''} · {headerDate}
        </h2>
        {isToday && past.length > 0 && (
          <button
            type="button"
            onClick={() => setShowPast((v) => !v)}
            className="text-xs font-medium text-sea-700 hover:underline ring-focus"
          >
            {showPast ? 'Hide' : 'Show'} {past.length} past sailing{past.length === 1 ? '' : 's'}
          </button>
        )}
      </div>

      <ul className="space-y-2">
        {isToday && showPast && past.map((s, i) => (
          <SailingCard
            key={s.departISO}
            sailing={s}
            past
            className="wave-in"
            style={{ animationDelay: `${i * 30}ms` }}
          />
        ))}
        {shown.map((s, i) => (
          <SailingCard
            key={s.departISO}
            sailing={s}
            className="wave-in"
            style={{ animationDelay: `${i * 45}ms` }}
          />
        ))}
      </ul>

      {remaining > 0 && (
        <div className="fade-in" style={{ animationDelay: `${shown.length * 45 + 80}ms` }}>
          <LoadMoreButton
            remaining={remaining}
            onClick={() => setVisible((v) => v + PAGE)}
          />
        </div>
      )}
    </section>
  );
}
