'use client';

import dynamic from 'next/dynamic';
import { Header } from './Header';

const SeaScene = dynamic(() => import('./scene/SeaScene').then((m) => m.SeaScene), {
  ssr: false,
  loading: () => null,
});

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* sky gradient backdrop */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-[#dff1ff] via-[#eaf6ff] to-[#f6fbff]" />
      {/* warm sun glow */}
      <div className="absolute -top-24 left-1/3 -z-20 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(255,233,160,0.65),transparent)] blur-2xl" />

      {/* three.js water + ferry */}
      <div className="absolute inset-0 -z-10">
        <SeaScene />
      </div>

      {/* Multi-stop fade so the deep blue dissolves smoothly into the page bg.
          Sits above the canvas (no negative z) so it actually masks the bottom. */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80"
        style={{
          background:
            'linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(246,251,255,0.35) 35%, rgba(246,251,255,0.75) 65%, #ffffff 100%)',
        }}
      />
      {/* Soft top vignette behind copy for legibility without hiding the scene */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72"
        style={{
          background:
            'linear-gradient(to bottom, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.15) 60%, rgba(255,255,255,0) 100%)',
        }}
      />

      <div className="relative">
        <Header />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 pb-36 pt-8 sm:pb-48 sm:pt-12">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/85 px-3 py-1 text-xs font-medium text-sea-700 shadow-sm backdrop-blur">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sea-500" />
          Washington State Ferries · live schedule
        </span>

        <h1
          className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.05] tracking-tight text-ink-950 sm:text-6xl"
          style={{ textShadow: '0 1px 0 rgba(255,255,255,0.85), 0 0 24px rgba(255,255,255,0.55)' }}
        >
          Plan your ferry{' '}
          <span className="bg-gradient-to-r from-sea-700 to-sea-500 bg-clip-text text-transparent">
            like a flight.
          </span>
        </h1>
        <p
          className="mt-3 max-w-xl text-base font-medium text-ink-900 sm:text-lg"
          style={{ textShadow: '0 1px 0 rgba(255,255,255,0.9)' }}
        >
          Search any route, any day. A calm interface for choppy commutes.
        </p>
      </div>
    </section>
  );
}
