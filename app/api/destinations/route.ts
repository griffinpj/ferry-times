import { NextResponse } from 'next/server';
import { fetchDestinations } from '@/lib/wsdotApi';
import { destinationsFrom } from '@/lib/schedule';
import { TERMINALS } from '@/lib/terminals';
import type { TerminalId } from '@/lib/types';

export const dynamic = 'force-dynamic';

const VALID_IDS: Set<string> = new Set(TERMINALS.map((t) => t.id));

export async function GET(req: Request) {
  const url = new URL(req.url);
  const from = url.searchParams.get('from');
  const date = url.searchParams.get('date');

  if (!from || !VALID_IDS.has(from) || !date) {
    return NextResponse.json({ error: 'from, date required' }, { status: 400 });
  }

  try {
    const live = await fetchDestinations(from as TerminalId, date);
    if (live !== null) {
      return NextResponse.json({ source: 'wsdot', destinations: live });
    }
  } catch (err) {
    console.warn('WSDOT destinations failed, falling back:', err);
  }
  return NextResponse.json({
    source: 'static',
    destinations: destinationsFrom(from as TerminalId),
  });
}
