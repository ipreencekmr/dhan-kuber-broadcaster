import prisma from "@/lib/prisma";

// POST /api/auth/forgot-password
export async function POST(req) {
  try {
    const { whatsapp } = await req.json();

    if (!whatsapp) {
      return Response.json({ success: false, error: "WhatsApp number required" }, { status: 400 });
    }

    // Find user by WhatsApp number
    const user = await prisma.user.findFirst({ where: { whatsapp } });
    if (!user) {
      return Response.json({ success: false, error: "User not found" }, { status: 404 });
    }

    // TODO: generate OTP and send via WhatsApp
    const otp = Math.floor(100000 + Math.random() * 900000); // 6-digit OTP
    console.log(`Send OTP ${otp} to ${whatsapp}`);

    // Here you can save OTP temporarily in DB or in-memory cache
    // e.g., await prisma.otp.create({ data: { userId: user.id, otp } });

    return Response.json({ success: true, message: "OTP sent successfully" });
  } catch (err) {
    console.error("POST /api/auth/forgot-password error:", err);
    return Response.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
