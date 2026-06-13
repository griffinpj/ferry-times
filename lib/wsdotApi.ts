import 'server-only';
import { WSDOT_TERMINAL_ID } from './wsdotIds';
import type { Sailing, TerminalId } from './types';

const TERMINAL_ID_BY_WSDOT: Record<number, TerminalId> = Object.fromEntries(
  Object.entries(WSDOT_TERMINAL_ID).map(([k, v]) => [v, k as TerminalId]),
) as Record<number, TerminalId>;

const BASE = 'https://www.wsdot.wa.gov/ferries/api/schedule/rest';

/** Convert "/Date(1719446400000-0700)/" → ISO string. */
function parseWsdotDate(s: string): string {
  const m = /\/Date\((-?\d+)([+-]\d{4})?\)\//.exec(s);
  if (!m) return new Date(s).toISOString();
  return new Date(parseInt(m[1], 10)).toISOString();
}

interface WsdotJourney {
  DepartingTime: string;
  ArrivingTime?: string;
  VesselName?: string;
}

interface WsdotTerminalCombo {
  DepartingTerminalID: number;
  ArrivingTerminalID: number;
  Times: WsdotJourney[];
}

interface WsdotResponse {
  TerminalCombos: WsdotTerminalCombo[];
}

/**
 * Fetch sailings from the WSDOT WSF schedule API for a single date.
 * Returns null if no API key configured. Throws on network/API errors.
 * Endpoint: /schedule/{TripDate}/{DepartingTerminalID}/{ArrivingTerminalID}
 */
export async function fetchSailings(
  from: TerminalId,
  to: TerminalId,
  date: string,
): Promise<Sailing[] | null> {
  const key = process.env.WSDOT_API_KEY;
  if (!key) return null;

  const fromId = WSDOT_TERMINAL_ID[from];
  const toId = WSDOT_TERMINAL_ID[to];
  if (!fromId || !toId) return [];

  const url = `${BASE}/schedule/${date}/${fromId}/${toId}?apiaccesscode=${key}`;
  const res = await fetch(url, { next: { revalidate: 600 } });
  if (!res.ok) throw new Error(`WSDOT API ${res.status}`);
  const data = (await res.json()) as WsdotResponse;

  const combo = data.TerminalCombos?.[0];
  if (!combo) return [];

  return combo.Times.map((j) => {
    const departISO = parseWsdotDate(j.DepartingTime);
    const arriveISO = j.ArrivingTime
      ? parseWsdotDate(j.ArrivingTime)
      : new Date(new Date(departISO).getTime() + 30 * 60_000).toISOString();
    const durationMin = Math.round(
      (new Date(arriveISO).getTime() - new Date(departISO).getTime()) / 60_000,
    );
    return { from, to, departISO, arriveISO, durationMin, vessel: j.VesselName };
  });
}

interface MatePair { DepartingTerminalID: number; ArrivingTerminalID: number }

/**
 * Reachable destinations from a given departing terminal on a date.
 * Returns null when no API key is configured.
 * Endpoint: /terminalsandmates/{TripDate} — lists every valid (depart,arrive) pair.
 */
export async function fetchDestinations(
  from: TerminalId,
  date: string,
): Promise<TerminalId[] | null> {
  const key = process.env.WSDOT_API_KEY;
  if (!key) return null;
  const fromId = WSDOT_TERMINAL_ID[from];
  if (!fromId) return [];
  const url = `${BASE}/terminalsandmates/${date}?apiaccesscode=${key}`;
  const res = await fetch(url, { next: { revalidate: 600 } });
  if (!res.ok) throw new Error(`WSDOT API ${res.status}`);
  const pairs = (await res.json()) as MatePair[];
  const out = new Set<TerminalId>();
  for (const p of pairs) {
    if (p.DepartingTerminalID !== fromId) continue;
    const id = TERMINAL_ID_BY_WSDOT[p.ArrivingTerminalID];
    if (id) out.add(id);
  }
  return Array.from(out);
}
