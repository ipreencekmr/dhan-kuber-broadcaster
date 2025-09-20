import prisma from './prisma';

export async function isAuthenticated(cookies) {
  const username = cookies.get('auth_token')?.value;
  if (!username) return false;

  // Optional: verify user exists in DB
  const user = await prisma.user.findUnique({ where: { username } });
  return !!user;
}
