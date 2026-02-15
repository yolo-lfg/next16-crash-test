import { NextResponse } from 'next/server';

export async function GET() {
  await new Promise(resolve => setTimeout(resolve, 300));
  return NextResponse.json({ route: 27, ts: Date.now() });
}
