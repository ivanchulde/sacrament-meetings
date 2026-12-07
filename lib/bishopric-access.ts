import 'server-only';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';

export async function hasBishopricAccess() {
  const session = await auth();
  const email = process.env.BISHOPRIC_EMAIL?.trim().toLowerCase();
  return Boolean(email && session?.user?.email === email);
}

export async function requireBishopric() {
  if (!(await hasBishopricAccess())) redirect('/login');
}
