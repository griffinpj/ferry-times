import { NextResponse } from 'next/server';
import { fetchSailings } from '@/lib/wsdotApi';
import { sailingsFor } from '@/lib/schedule';
import { TERMINALS } from '@/lib/terminals';
import type { TerminalId } from '@/lib/types';

export const dynamic = 'force-dynamic';

const VALID_IDS: Set<string> = new Set(TERMINALS.map((t) => t.id));

function isTerminal(id: string | null): id is TerminalId {
  return !!id && VALID_IDS.has(id);
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const from = url.searchParams.get('from');
  const to = url.searchParams.get('to');
  const date = url.searchParams.get('date');

  if (!isTerminal(from) || !isTerminal(to) || !date) {
    return NextResponse.json({ error: 'from, to, date required' }, { status: 400 });
  }

  try {
    const live = await fetchSailings(from, to, date);
    if (live !== null) {
      return NextResponse.json({ source: 'wsdot', sailings: live });
    }
  } catch (err) {
    console.warn('WSDOT API failed, falling back to static:', err);
  }
  return NextResponse.json({ source: 'static', sailings: sailingsFor(from, to, date) });
}
