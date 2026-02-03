import { NextResponse } from 'next/server';

export async function GET() {
  // Placeholder auth status - real Privy integration is external to this repo.
  return NextResponse.json({ message: 'Auth integration not available in this repo.' }, { status: 501 });
}
