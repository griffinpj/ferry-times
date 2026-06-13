import type { Terminal, TerminalId } from './types';

export const TERMINALS: Terminal[] = [
  { id: 'sea', name: 'Seattle (Colman Dock)', city: 'Seattle' },
  { id: 'bbi', name: 'Bainbridge Island', city: 'Bainbridge Is.' },
  { id: 'bre', name: 'Bremerton', city: 'Bremerton' },
  { id: 'edm', name: 'Edmonds', city: 'Edmonds' },
  { id: 'kin', name: 'Kingston', city: 'Kingston' },
  { id: 'muk', name: 'Mukilteo', city: 'Mukilteo' },
  { id: 'cli', name: 'Clinton (Whidbey Is.)', city: 'Clinton' },
  { id: 'pde', name: 'Point Defiance', city: 'Tacoma' },
  { id: 'tah', name: 'Tahlequah (Vashon Is.)', city: 'Vashon' },
  { id: 'fau', name: 'Fauntleroy (West Seattle)', city: 'Seattle' },
  { id: 'vas', name: 'Vashon (North End)', city: 'Vashon' },
  { id: 'sou', name: 'Southworth', city: 'Southworth' },
  { id: 'ana', name: 'Anacortes', city: 'Anacortes' },
  { id: 'sjs', name: 'Friday Harbor (San Juan Is.)', city: 'Friday Harbor' },
  { id: 'orc', name: 'Orcas Island', city: 'Orcas' },
  { id: 'lop', name: 'Lopez Island', city: 'Lopez' },
  { id: 'shs', name: 'Shaw Island', city: 'Shaw' },
  { id: 'sid', name: 'Sidney B.C.', city: 'Sidney BC' },
  { id: 'pto', name: 'Port Townsend', city: 'Port Townsend' },
  { id: 'cou', name: 'Coupeville (Whidbey Is.)', city: 'Coupeville' },
];

export const BY_ID: Record<string, Terminal> = Object.fromEntries(
  TERMINALS.map((t) => [t.id, t]),
);

export function terminal(id: TerminalId | string): Terminal | undefined {
  return BY_ID[id];
}
