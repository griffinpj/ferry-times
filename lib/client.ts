import type { Sailing, SearchQuery } from './types';

export interface SailingsResponse {
  source: 'wsdot' | 'static';
  sailings: Sailing[];
}

export async function fetchSailingsClient(q: SearchQuery): Promise<SailingsResponse> {
  const params = new URLSearchParams({ from: q.from, to: q.to, date: q.date });
  const res = await fetch(`/api/sailings?${params}`);
  if (!res.ok) throw new Error(`API ${res.status}`);
  return res.json();
}
