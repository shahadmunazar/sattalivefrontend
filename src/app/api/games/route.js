import { NextResponse } from 'next/server';
import { getTodayResults } from '../../../lib/api';

export async function GET() {
  const data = await getTodayResults();

  return NextResponse.json(
    {
      status: 200,
      data,
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=45, stale-while-revalidate=60',
      },
    }
  );
}

