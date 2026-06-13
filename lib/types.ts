export type TerminalId =
  | 'sea' | 'bbi' | 'bre' | 'edm' | 'kin' | 'muk' | 'cli' | 'pde' | 'tah'
  | 'fau' | 'vas' | 'sou' | 'ana' | 'sjs' | 'orc' | 'lop' | 'shs' | 'sid' | 'pto' | 'cou';

export interface Terminal {
  id: TerminalId;
  name: string;
  city: string;
}

export interface Route {
  from: TerminalId;
  to: TerminalId;
  durationMin: number;
  vessel?: string;
  /** First sailing (minutes after midnight) */
  firstDeparture: number;
  /** Last sailing (minutes after midnight) */
  lastDeparture: number;
  /** Headway between sailings, minutes */
  headwayMin: number;
}

export interface Sailing {
  from: TerminalId;
  to: TerminalId;
  /** ISO datetime for departure */
  departISO: string;
  /** ISO datetime for arrival */
  arriveISO: string;
  durationMin: number;
  vessel?: string;
}

export interface SearchQuery {
  from: TerminalId | '';
  to: TerminalId | '';
  date: string; // yyyy-mm-dd
}
