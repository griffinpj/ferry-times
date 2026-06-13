import { terminal } from '@/lib/terminals';
import { fmtDuration, fmtTime } from '@/lib/format';
import type { Sailing } from '@/lib/types';

interface Props {
  sailing: Sailing;
  past?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function SailingCard({ sailing, past, className = '', style }: Props) {
  const from = terminal(sailing.from);
  const to = terminal(sailing.to);

  return (
    <li
      style={style}
      className={`group rounded-xl border border-ink-300/60 bg-white p-4 shadow-card transition hover:border-sea-500/70 hover:shadow-pop ${past ? 'opacity-60' : ''} ${className}`}
    >
      <div className="flex items-center gap-4">
        <div className="w-24 shrink-0">
          <div className="text-lg font-semibold tabular-nums">{fmtTime(sailing.departISO)}</div>
          <div className="text-xs uppercase tracking-wide text-ink-500">Depart</div>
        </div>

        <Track durationLabel={fmtDuration(sailing.durationMin)} />

        <div className="w-24 shrink-0 text-right">
          <div className="text-lg font-semibold tabular-nums">{fmtTime(sailing.arriveISO)}</div>
          <div className="text-xs uppercase tracking-wide text-ink-500">Arrive</div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-ink-700">
        <span>
          <strong>{from?.city}</strong> → <strong>{to?.city}</strong>
        </span>
        {sailing.vessel && (
          <span className="rounded-full bg-sea-50 px-2 py-0.5 text-xs font-medium text-sea-700">
            {sailing.vessel}
          </span>
        )}
      </div>
    </li>
  );
}

function Track({ durationLabel }: { durationLabel: string }) {
  return (
    <div className="flex-1">
      <div className="flex items-center gap-2 text-xs text-ink-500">
        <span className="h-2 w-2 rounded-full bg-sea-500" />
        <div className="relative h-px flex-1 bg-ink-300">
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-white px-2 text-[11px] font-medium text-ink-700">
            {durationLabel}
          </div>
        </div>
        <span className="h-2 w-2 rounded-full bg-sea-700" />
      </div>
    </div>
  );
}
