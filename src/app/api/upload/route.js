import prisma from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const records = await prisma.record.findMany({ orderBy: { id: 'desc' } });
    return NextResponse.json(records);
  } catch (err) {
    console.error('❌ GET /api/upload error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { records } = await req.json();

    // ✅ Validate records before saving
    const valid = [];
    const invalid = [];

    for (let r of records) {
      const isValid =
        r.account?.trim() &&
        r.name?.trim() &&
        /^\d{10}$/.test(r.whatsapp || '');

      if (isValid) {
        valid.push({
          account: r.account,
          name: r.name,
          whatsapp: r.whatsapp,
          status: r.status || 'pending',
          date: r.date ? new Date(r.date) : new Date(),
        });
      } else {
        invalid.push(r);
      }
    }

    if (valid.length > 0) {
      await prisma.record.createMany({ data: valid });
    }

    return NextResponse.json({
      success: true,
      inserted: valid.length,
      invalid,
    });
  } catch (err) {
    console.error('❌ POST /api/upload error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE() {
  try {
    await prisma.record.deleteMany();
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('❌ DELETE /api/upload error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
