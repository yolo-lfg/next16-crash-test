import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await new Promise(resolve => setTimeout(resolve, 300));
  return NextResponse.json({ id, timestamp: Date.now() });
}
