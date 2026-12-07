import { signOut } from '@/auth';
import { hasBishopricAccess } from '@/lib/bishopric-access';
import NavLinks from './NavLinks';

async function logout() {
  'use server';
  await signOut({ redirectTo: '/' });
}

export default async function Header() {
  const canManageMeetings = await hasBishopricAccess();

  return (
    <header className="site-header border-b border-[var(--border)] bg-[var(--card)]">
      <div className="flex w-full flex-col gap-4 px-8 py-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-medium text-[var(--primary)]">
            Barrio Pradera
          </p>

          <p className="text-2xl font-bold">
            Sacrament Meeting Planner
          </p>

          <p className="mt-1 text-sm text-[var(--muted)]">
            Planificador de reuniones sacramentales
          </p>
        </div>

        <NavLinks
          signOutControl={canManageMeetings && (
            <form action={logout}>
              <button
                type="submit"
                className="rounded-md px-3 py-2 text-sm font-medium text-[var(--foreground)] transition hover:bg-[var(--primary-light)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
              >
                Cerrar sesión
              </button>
            </form>
          )}
        />
      </div>
    </header>
  );
}
