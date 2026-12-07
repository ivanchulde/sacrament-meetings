import 'server-only';
import bcrypt from 'bcryptjs';
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';

const credentialsSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(1).refine((value) => Buffer.byteLength(value) <= 72),
});

export const { auth, handlers, signIn, signOut } = NextAuth({
  pages: { signIn: '/login' },
  providers: [
    Credentials({
      credentials: { email: {}, password: { type: 'password' } },
      async authorize(input) {
        const parsed = credentialsSchema.safeParse(input);
        const email = process.env.BISHOPRIC_EMAIL?.trim().toLowerCase();
        const hash = process.env.BISHOPRIC_PASSWORD_HASH;

        if (!parsed.success || !email || !hash) return null;

        const matches = await bcrypt.compare(parsed.data.password, hash);
        return matches && parsed.data.email === email ? { id: email, email } : null;
      },
    }),
  ],
});
