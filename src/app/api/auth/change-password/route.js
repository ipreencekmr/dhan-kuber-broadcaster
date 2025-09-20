import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';

let users = []; // Use same DB
let otpStore = {}; // OTP from reset

export async function POST(req) {
  const { username, newPassword, otp } = await req.json();

  if (otpStore[username] != otp) {
    return NextResponse.json({ error: 'Invalid OTP' }, { status: 400 });
  }

  const user = users.find(u => u.username === username);
  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

  user.password = await bcrypt.hash(newPassword, 10);
  delete otpStore[username];

  return NextResponse.json({ success: true });
}
