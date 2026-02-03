import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ message: 'Not implemented: backend must provide agents list' }, { status: 501 });
}

export async function POST() {
  return NextResponse.json({ message: 'Not implemented: create agent endpoint' }, { status: 501 });
}
