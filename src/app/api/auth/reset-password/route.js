import prisma from "@/lib/prisma";

// POST /api/auth/reset-password
export async function POST(req) {
  try {
    const { whatsapp, otp, newPassword } = await req.json();

    if (!whatsapp || !otp || !newPassword) {
      return Response.json(
        { success: false, error: "WhatsApp, OTP and new password are required" },
        { status: 400 }
      );
    }

    // Find the user by WhatsApp number
    const user = await prisma.user.findFirst({ where: { whatsapp } });
    if (!user) {
      return Response.json({ success: false, error: "User not found" }, { status: 404 });
    }

    // TODO: Verify OTP
    // For now, we just log it
    // You should store OTP in DB or cache and compare here
    console.log(`Verifying OTP ${otp} for user ${user.whatsapp}`);

    // Hash the new password
    const bcrypt = await import("bcryptjs");
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password in database
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword },
    });

    return Response.json({ success: true, message: "Password reset successfully" });
  } catch (err) {
    console.error("POST /api/auth/reset-password error:", err);
    return Response.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
