import { NextResponse } from 'next/server';

export async function POST(request: Request, { params }: { params: { id: string } }) {
  // This is intentionally a placeholder to avoid inventing backend logic.
  return NextResponse.json({ message: 'Not implemented: agent action endpoint' }, { status: 501 });
}
