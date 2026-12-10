import { Navigate } from 'react-router-dom';
import { PageSpinner } from '../components/Spinner';
import { AuthFooterLinks } from '../features/auth/AuthFooterLinks';
import { EventDeskLogo } from '../features/auth/EventDeskLogo';
import { useCurrentOrg } from '../features/auth/useCurrentOrg';

// Dark brand panel on the left (desktop only), form on the right.
export function AuthPageShell({ aside, asideClassName, topLink, children }) {
  const { data: organization, isPending } = useCurrentOrg();

  if (isPending) return <PageSpinner />;
  if (organization) return <Navigate to="/dashboard" replace />;

  return (
    <div className="min-h-screen bg-paper font-ui text-ink lg:flex">
      <aside className={`hidden shrink-0 bg-ink lg:sticky lg:top-0 lg:flex lg:h-screen ${asideClassName}`}>{aside}</aside>

      <div className="flex min-h-screen flex-1 flex-col px-6 py-8 sm:px-10 lg:px-14 lg:py-10">
        <header className="flex items-center justify-between gap-4 lg:justify-end">
          <span className="lg:hidden">
            <EventDeskLogo tone="dark" />
          </span>
          <p className="text-right text-sm text-muted">{topLink}</p>
        </header>
        <main className="flex flex-1 items-center py-12">{children}</main>
        <footer>
          <AuthFooterLinks />
        </footer>
      </div>
    </div>
  );
}
