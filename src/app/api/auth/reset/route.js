import { NextResponse } from 'next/server';
import { sendWhatsAppMessage } from '@/lib/whatsapp';

let otpStore = {}; // { username: otp }

export async function POST(req) {
  const { username } = await req.json();
  const otp = Math.floor(100000 + Math.random() * 900000);
  otpStore[username] = otp;

  // Send OTP via WhatsApp
  await sendWhatsAppMessage(username, 'otp', otp);

  return NextResponse.json({ success: true, message: 'OTP sent' });
}
