export function SailingsLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mt-6 overflow-hidden rounded-2xl border border-ink-300/60 bg-gradient-to-b from-sea-50 to-white p-8 shadow-card"
    >
      <div className="mx-auto flex max-w-md flex-col items-center gap-4">
        <FerryWaves />
        <p className="text-sm font-medium text-ink-700">Charting today's sailings…</p>
        <p className="text-xs text-ink-500">Pulling live WSF data</p>
      </div>
    </div>
  );
}

function FerryWaves() {
  return (
    <svg viewBox="0 0 220 90" width="220" height="90" aria-hidden>
      <defs>
        <linearGradient id="hull" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e6eef5" />
        </linearGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7cc4fb" />
          <stop offset="100%" stopColor="#1f86d6" />
        </linearGradient>
      </defs>

      {/* ferry — translates left↔right + bobs */}
      <g className="ferry">
        <g className="bob">
          <rect x="60" y="34" width="100" height="14" rx="2" fill="url(#hull)" />
          <path d="M60 48 L160 48 L150 56 L70 56 Z" fill="#0c6cb5" />
          <rect x="78" y="22" width="64" height="12" rx="2" fill="#0c6cb5" />
          <rect x="92" y="14" width="22" height="10" rx="1" fill="#0a548a" />
          <rect x="118" y="14" width="4" height="10" fill="#0a548a" />
          <rect x="82" y="38" width="56" height="4" fill="#0b1220" opacity=".85" />
        </g>
      </g>

      {/* three wave layers travelling right→left at staggered speeds */}
      <g className="waves">
        <path
          className="wave w1"
          d="M-220 70 Q-165 62 -110 70 T0 70 T110 70 T220 70 T330 70 T440 70 V90 H-220 Z"
          fill="url(#water)"
          opacity=".55"
        />
        <path
          className="wave w2"
          d="M-220 76 Q-160 70 -100 76 T20 76 T140 76 T260 76 T380 76 T500 76 V90 H-220 Z"
          fill="url(#water)"
          opacity=".75"
        />
        <path
          className="wave w3"
          d="M-220 82 Q-150 78 -80 82 T60 82 T200 82 T340 82 T480 82 V90 H-220 Z"
          fill="url(#water)"
        />
      </g>

      <style>{`
        .ferry { animation: cruise 4.2s ease-in-out infinite; transform-origin: center; }
        .bob   { animation: bob 1.6s ease-in-out infinite; transform-origin: center; }
        .wave  { transform-origin: center; }
        .w1 { animation: drift 2.4s linear infinite; }
        .w2 { animation: drift 1.8s linear infinite; animation-delay: -0.4s; }
        .w3 { animation: drift 1.4s linear infinite; animation-delay: -0.8s; }
        @keyframes cruise {
          0%   { transform: translateX(-30px); }
          50%  { transform: translateX(30px); }
          100% { transform: translateX(-30px); }
        }
        @keyframes bob {
          0%, 100% { transform: translateY(0) rotate(-1.2deg); }
          50%      { transform: translateY(-2px) rotate(1.2deg); }
        }
        @keyframes drift {
          from { transform: translateX(0); }
          to   { transform: translateX(-110px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .ferry, .bob, .wave { animation: none; }
        }
      `}</style>
    </svg>
  );
}
