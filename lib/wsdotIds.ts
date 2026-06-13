import type { TerminalId } from './types';

/**
 * Mapping from our TerminalId → WSDOT TerminalID (used by the WSF REST API).
 * Source: https://www.wsdot.wa.gov/ferries/api/terminals/rest/help (terminalbasics).
 */
export const WSDOT_TERMINAL_ID: Record<TerminalId, number> = {
  ana: 1,
  bbi: 3,
  bre: 4,
  cli: 5,
  cou: 11, // Coupeville (Keystone)
  edm: 8,
  fau: 9,
  sjs: 10, // Friday Harbor
  kin: 12,
  lop: 13,
  muk: 14,
  orc: 15,
  pde: 16, // Point Defiance
  pto: 17, // Port Townsend
  sea: 7,  // Seattle (Colman Dock)
  shs: 18, // Shaw Island
  sid: 19, // Sidney BC
  sou: 20,
  tah: 21,
  vas: 22,
};
