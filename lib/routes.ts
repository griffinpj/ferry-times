import type { Route } from './types';

/** Minutes after midnight helper */
const t = (h: number, m = 0) => h * 60 + m;

/**
 * Approximate WSF schedules — durations are accurate; headways/first/last
 * are typical weekday patterns. Source: wsdot.com/ferries/schedule/
 * For live, exact times set WSDOT_API_KEY and use lib/wsdotApi.
 */
export const ROUTES: Route[] = [
  // Central Sound
  { from: 'sea', to: 'bbi', durationMin: 35, firstDeparture: t(5, 30), lastDeparture: t(23, 25), headwayMin: 60, vessel: 'M/V Tacoma' },
  { from: 'bbi', to: 'sea', durationMin: 35, firstDeparture: t(4, 45), lastDeparture: t(22, 40), headwayMin: 60, vessel: 'M/V Tacoma' },

  { from: 'sea', to: 'bre', durationMin: 60, firstDeparture: t(6, 20), lastDeparture: t(23, 0), headwayMin: 90, vessel: 'M/V Kaleetan' },
  { from: 'bre', to: 'sea', durationMin: 60, firstDeparture: t(5, 0), lastDeparture: t(21, 30), headwayMin: 90, vessel: 'M/V Kaleetan' },

  { from: 'edm', to: 'kin', durationMin: 30, firstDeparture: t(5, 30), lastDeparture: t(23, 15), headwayMin: 45, vessel: 'M/V Spokane' },
  { from: 'kin', to: 'edm', durationMin: 30, firstDeparture: t(4, 40), lastDeparture: t(22, 25), headwayMin: 45, vessel: 'M/V Spokane' },

  { from: 'muk', to: 'cli', durationMin: 20, firstDeparture: t(5, 0), lastDeparture: t(1, 0) + 24 * 60, headwayMin: 30, vessel: 'M/V Suquamish' },
  { from: 'cli', to: 'muk', durationMin: 20, firstDeparture: t(4, 30), lastDeparture: t(0, 30) + 24 * 60, headwayMin: 30, vessel: 'M/V Suquamish' },

  { from: 'pde', to: 'tah', durationMin: 15, firstDeparture: t(5, 50), lastDeparture: t(22, 55), headwayMin: 50, vessel: 'M/V Chetzemoka' },
  { from: 'tah', to: 'pde', durationMin: 15, firstDeparture: t(6, 10), lastDeparture: t(23, 15), headwayMin: 50, vessel: 'M/V Chetzemoka' },

  // Triangle (Fauntleroy-Vashon-Southworth)
  { from: 'fau', to: 'vas', durationMin: 20, firstDeparture: t(5, 0), lastDeparture: t(0, 50) + 24 * 60, headwayMin: 35, vessel: 'M/V Issaquah' },
  { from: 'vas', to: 'fau', durationMin: 20, firstDeparture: t(5, 25), lastDeparture: t(1, 15) + 24 * 60, headwayMin: 35, vessel: 'M/V Issaquah' },
  { from: 'fau', to: 'sou', durationMin: 35, firstDeparture: t(5, 30), lastDeparture: t(23, 30), headwayMin: 60, vessel: 'M/V Issaquah' },
  { from: 'sou', to: 'fau', durationMin: 35, firstDeparture: t(5, 0), lastDeparture: t(22, 30), headwayMin: 60, vessel: 'M/V Issaquah' },
  { from: 'vas', to: 'sou', durationMin: 10, firstDeparture: t(6, 0), lastDeparture: t(22, 0), headwayMin: 60, vessel: 'M/V Issaquah' },
  { from: 'sou', to: 'vas', durationMin: 10, firstDeparture: t(6, 30), lastDeparture: t(22, 30), headwayMin: 60, vessel: 'M/V Issaquah' },

  // Port Townsend / Coupeville
  { from: 'pto', to: 'cou', durationMin: 35, firstDeparture: t(6, 30), lastDeparture: t(20, 45), headwayMin: 90, vessel: 'M/V Kennewick' },
  { from: 'cou', to: 'pto', durationMin: 35, firstDeparture: t(7, 45), lastDeparture: t(22, 0), headwayMin: 90, vessel: 'M/V Kennewick' },

  // San Juans (Anacortes hub) — interisland headways are sparse, treat as ~3hr
  { from: 'ana', to: 'sjs', durationMin: 75, firstDeparture: t(6, 30), lastDeparture: t(20, 30), headwayMin: 150, vessel: 'M/V Yakima' },
  { from: 'sjs', to: 'ana', durationMin: 75, firstDeparture: t(7, 50), lastDeparture: t(21, 50), headwayMin: 150, vessel: 'M/V Yakima' },
  { from: 'ana', to: 'orc', durationMin: 70, firstDeparture: t(6, 30), lastDeparture: t(20, 30), headwayMin: 180, vessel: 'M/V Samish' },
  { from: 'orc', to: 'ana', durationMin: 70, firstDeparture: t(8, 0), lastDeparture: t(22, 0), headwayMin: 180, vessel: 'M/V Samish' },
  { from: 'ana', to: 'lop', durationMin: 45, firstDeparture: t(6, 30), lastDeparture: t(20, 30), headwayMin: 180, vessel: 'M/V Samish' },
  { from: 'lop', to: 'ana', durationMin: 45, firstDeparture: t(7, 35), lastDeparture: t(21, 30), headwayMin: 180, vessel: 'M/V Samish' },
  { from: 'ana', to: 'shs', durationMin: 60, firstDeparture: t(7, 0), lastDeparture: t(19, 30), headwayMin: 240, vessel: 'M/V Tillikum' },
  { from: 'shs', to: 'ana', durationMin: 60, firstDeparture: t(8, 15), lastDeparture: t(20, 45), headwayMin: 240, vessel: 'M/V Tillikum' },

  // Sidney BC (seasonal, one daily) — model as headway 0 with single departure
  { from: 'ana', to: 'sid', durationMin: 180, firstDeparture: t(8, 5), lastDeparture: t(8, 5), headwayMin: 0, vessel: 'M/V Chelan' },
  { from: 'sid', to: 'ana', durationMin: 180, firstDeparture: t(13, 5), lastDeparture: t(13, 5), headwayMin: 0, vessel: 'M/V Chelan' },
];
