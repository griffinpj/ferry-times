'use client';

import { useEffect, useMemo, useState } from 'react';
import { Hero } from '@/components/Hero';
import { SearchBar } from '@/components/SearchBar';
import { ResultsList } from '@/components/ResultsList';
import { SailingsLoader } from '@/components/SailingsLoader';
import { PopularRoutes } from '@/components/PopularRoutes';
import { Footer } from '@/components/Footer';
import { todayLocalISODate } from '@/lib/format';
import { fetchSailingsClient } from '@/lib/client';
import type { Sailing, SearchQuery } from '@/lib/types';

export default function Page() {
  const today = useMemo(() => todayLocalISODate(), []);
  const [query, setQuery] = useState<SearchQuery>({ from: '', to: '', date: today });
  const [submitted, setSubmitted] = useState<SearchQuery | null>(null);
  const [sailings, setSailings] = useState<Sailing[]>([]);
  const [source, setSource] = useState<'wsdot' | 'static' | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!submitted) { setSailings([]); setSource(null); return; }
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchSailingsClient(submitted)
      .then((r) => { if (!cancelled) { setSailings(r.sailings); setSource(r.source); } })
      .catch((e) => { if (!cancelled) setError(String(e.message ?? e)); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [submitted]);

  const runWith = (q: SearchQuery) => {
    setQuery(q);
    setSubmitted(q);
  };

  const handleQueryChange = (next: SearchQuery) => {
    if (submitted && (next.from !== submitted.from || next.to !== submitted.to)) {
      setSubmitted(null);
    }
    setQuery(next);
  };

  return (
    <main className="flex min-h-screen flex-col">
      <Hero />

      <div className="relative z-10 mx-auto -mt-16 w-full max-w-5xl px-6 sm:-mt-24">
        <SearchBar
          query={query}
          onChange={handleQueryChange}
          onSearch={(q) => setSubmitted(q ?? query)}
          minDate={today}
        />

        {!submitted && <PopularRoutes date={query.date} onPick={runWith} />}

        {submitted && (
          <>
            {loading && <SailingsLoader />}
            {error && <div className="mt-6 text-sm text-red-600">Couldn't load sailings: {error}</div>}
            {!loading && !error && (
              <>
                {source === 'static' && (
                  <div className="mt-6 rounded-md border border-sand-100 bg-sand-50 px-3 py-2 text-xs text-ink-700">
                    Showing approximate pattern. Set <code>WSDOT_API_KEY</code> for live WSF data.
                  </div>
                )}
                <ResultsList sailings={sailings} isToday={submitted.date === today} />
              </>
            )}
          </>
        )}
      </div>

      <div className="mt-auto">
        <Footer />
      </div>
    </main>
  );
}
