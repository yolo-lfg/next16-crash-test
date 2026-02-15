import { NextResponse } from 'next/server';

export async function GET() {
  await new Promise(resolve => setTimeout(resolve, 300));
  return NextResponse.json({ route: 53, ts: Date.now() });
}
