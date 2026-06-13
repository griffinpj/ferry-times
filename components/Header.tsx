export function Header() {
  return (
    <header className="px-6 pt-6">
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <a href="/" className="flex items-center gap-2 ring-focus rounded-md">
          <Logo />
          <span className="text-lg font-semibold tracking-tight">Ferry Times</span>
        </a>
        <nav className="hidden gap-6 text-sm text-ink-500 md:flex">
          <a className="hover:text-ink-900" href="https://wsdot.com/ferries/schedule/" target="_blank" rel="noreferrer">
            Official WSF schedule ↗
          </a>
        </nav>
      </div>
    </header>
  );
}

function Logo() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden>
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1f86d6" />
          <stop offset="100%" stopColor="#0a548a" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="url(#g)" />
      <path d="M5 22 L27 22 L24 26 L8 26 Z" fill="white" opacity=".95" />
      <path d="M10 22 L10 14 L22 14 L22 22 Z" fill="white" opacity=".85" />
      <rect x="13" y="10" width="6" height="4" fill="white" opacity=".9" />
      <path d="M3 28 Q8 26 13 28 T23 28 T33 28" stroke="white" strokeOpacity=".6" strokeWidth="1.2" fill="none" />
    </svg>
  );
}
