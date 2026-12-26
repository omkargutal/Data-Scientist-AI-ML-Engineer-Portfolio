import { NextResponse } from 'next/server';
import { isAuthorized } from '@/lib/auth';
import { addEntry, isEntryType } from '@/lib/portfolio';

const unauthorized = () => NextResponse.json({ error: 'Invalid passcode' }, { status: 401 });

// Lets the admin page check a passcode before showing the forms
export async function GET(req: Request) {
  return isAuthorized(req) ? NextResponse.json({ success: true }) : unauthorized();
}

export async function POST(req: Request) {
  if (!isAuthorized(req)) return unauthorized();

  try {
    const { type, data } = await req.json();

    if (!type || !data) {
      return NextResponse.json({ error: 'Missing type or data' }, { status: 400 });
    }
    if (!isEntryType(type)) {
      return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
    }

    return NextResponse.json({ success: true, item: await addEntry(type, data) });
  } catch (error: unknown) {
    console.error('API Error:', error);
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
}
