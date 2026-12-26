import { connection, NextResponse } from 'next/server';
import { getPortfolio } from '@/lib/portfolio';

export async function GET() {
  // Run on each request, while the GitHub request keeps its own hourly cache
  await connection();

  try {
    return NextResponse.json(await getPortfolio());
  } catch (error: unknown) {
    console.error('Database error:', error);
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
}
