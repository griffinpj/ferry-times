import { sailingsFor } from './schedule';
import type { Sailing, SearchQuery, TerminalId } from './types';

export function runSearch(q: SearchQuery): Sailing[] {
  if (!q.from || !q.to || q.from === q.to || !q.date) return [];
  return sailingsFor(q.from as TerminalId, q.to as TerminalId, q.date);
}

export function splitByTime(sailings: Sailing[]): {
  upcoming: Sailing[];
  past: Sailing[];
} {
  const now = Date.now();
  const upcoming: Sailing[] = [];
  const past: Sailing[] = [];
  for (const s of sailings) {
    (new Date(s.departISO).getTime() >= now ? upcoming : past).push(s);
  }
  return { upcoming, past };
}
