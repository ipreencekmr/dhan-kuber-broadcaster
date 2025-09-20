'use server';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { sendWhatsAppMessage } from '@/lib/whatsapp';

export async function POST(req) {
  const { records, template, variables } = await req.json();

  for (let r of records) {
    await sendWhatsAppMessage(r.whatsapp, template, variables);
    await prisma.upload.update({
      where: { id: r.id },
      data: { status: 'delivered', date: new Date() },
    });
  }

  return NextResponse.json({ success: true });
}
