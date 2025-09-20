import { NextResponse } from 'next/server';

let marketingInfo = {
  description: 'Welcome to Dhan Kuber Cooperative Society',
  address: 'Society Address',
  schemes: 'Scheme list',
};

export async function GET() {
  return NextResponse.json(marketingInfo);
}

export async function POST(req) {
  const { description, address, schemes } = await req.json();
  marketingInfo = { description, address, schemes };
  return NextResponse.json({ success: true });
}
