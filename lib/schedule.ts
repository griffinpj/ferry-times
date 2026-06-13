import { ROUTES } from './routes';
import type { Route, Sailing, TerminalId } from './types';

function findRoute(from: TerminalId, to: TerminalId): Route | undefined {
  return ROUTES.find((r) => r.from === from && r.to === to);
}

function atMinutes(date: string, minutesAfterMidnight: number): string {
  const [y, m, d] = date.split('-').map(Number);
  const base = new Date(Date.UTC(y, m - 1, d, 0, 0, 0));
  base.setUTCMinutes(base.getUTCMinutes() + minutesAfterMidnight);
  return base.toISOString();
}

/** Expand a Route's headway pattern into discrete Sailings for a given date. */
export function sailingsFor(
  from: TerminalId,
  to: TerminalId,
  date: string,
): Sailing[] {
  const route = findRoute(from, to);
  if (!route) return [];
  const out: Sailing[] = [];
  const { firstDeparture, lastDeparture, headwayMin, durationMin, vessel } = route;
  if (headwayMin <= 0) {
    out.push({
      from, to, durationMin, vessel,
      departISO: atMinutes(date, firstDeparture),
      arriveISO: atMinutes(date, firstDeparture + durationMin),
    });
    return out;
  }
  for (let m = firstDeparture; m <= lastDeparture; m += headwayMin) {
    out.push({
      from, to, durationMin, vessel,
      departISO: atMinutes(date, m),
      arriveISO: atMinutes(date, m + durationMin),
    });
  }
  return out;
}

/** All direct destinations reachable from a given terminal. */
export function destinationsFrom(from: TerminalId): TerminalId[] {
  return Array.from(new Set(ROUTES.filter((r) => r.from === from).map((r) => r.to)));
}

/** All terminals with a direct route into the given destination. */
export function originsFor(to: TerminalId): TerminalId[] {
  return Array.from(new Set(ROUTES.filter((r) => r.to === to).map((r) => r.from)));
}
