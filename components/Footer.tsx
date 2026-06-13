export function Footer() {
  return (
    <footer className="mt-16 border-t border-ink-300/60 py-6">
      <div className="mx-auto max-w-5xl px-6 text-xs text-ink-500">
        Schedules are approximate weekday patterns derived from{' '}
        <a className="underline hover:text-ink-700" href="https://wsdot.com/ferries/schedule/" target="_blank" rel="noreferrer">
          wsdot.com/ferries/schedule
        </a>
        . Always confirm with WSF before traveling.
      </div>
    </footer>
  );
}
