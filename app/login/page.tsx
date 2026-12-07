import { AuthError } from 'next-auth';
import { redirect } from 'next/navigation';
import { signIn } from '@/auth';

async function login(formData: FormData) {
  'use server';

  try {
    await signIn('credentials', {
      email: formData.get('email'),
      password: formData.get('password'),
      redirectTo: '/meetings',
    });
  } catch (error) {
    if (!(error instanceof AuthError) || error.type !== 'CredentialsSignin') {
      throw error;
    }
  }

  redirect('/login?error=credentials');
}

export default async function LoginPage({ searchParams }: PageProps<'/login'>) {
  const { error } = await searchParams;
  const inputClassName = 'mt-1 w-full rounded-lg border border-[var(--border)] px-3 py-2';

  return (
    <form
      action={login}
      className="mx-auto max-w-md space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm"
    >
      <h1 className="text-2xl font-bold">Acceso del obispado</h1>
      <div>
        <label htmlFor="email" className="text-sm font-medium">Correo electrónico</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          className={inputClassName}
          required
        />
      </div>
      <div>
        <label htmlFor="password" className="text-sm font-medium">Contraseña</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          className={inputClassName}
          required
        />
      </div>
      {error === 'credentials' && (
        <p role="alert" className="text-sm text-red-700">El correo o la contraseña son incorrectos.</p>
      )}
      <button
        type="submit"
        className="rounded-lg bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--primary-strong)]"
      >
        Iniciar sesión
      </button>
    </form>
  );
}
