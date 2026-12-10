import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { logout } from '../api/auth';
import { EventDeskLogo } from '../features/auth/EventDeskLogo';
import { useCurrentOrg } from '../features/auth/useCurrentOrg';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/events', label: 'Events' },
];

const navLinkClassName = ({ isActive }) =>
  `flex items-center gap-3 rounded-[3px] px-3 py-2.5 text-sm ${
    isActive ? 'bg-paper/10 text-paper' : 'text-paper/70 hover:bg-paper/5 hover:text-paper'
  }`;

function initials(name) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
}

export function AppLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: organization } = useCurrentOrg();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const logoutMutation = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      // Drop every cached query so the next org to log in on this browser sees none of this org's data.
      queryClient.clear();
      navigate('/login', { replace: true });
    },
  });

  const closeMenu = () => setIsMenuOpen(false);

  const navigation = (
    <div className="flex flex-col gap-9">
      <nav aria-label="Main" className="flex flex-col gap-0.5">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.to} to={item.to} end className={navLinkClassName} onClick={closeMenu}>
            {({ isActive }) => (
              <>
                <span className={`h-1.5 w-1.5 rounded-full ${isActive ? 'bg-ember' : ''}`} />
                {item.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>
      <Link
        to="/events/new"
        onClick={closeMenu}
        className="mx-3 flex items-center justify-between rounded-[3px] border border-dashed border-paper/25 px-3.5 py-3 text-sm text-paper hover:border-paper/50"
      >
        New event
        <span className="font-mono text-[15px] text-ember">+</span>
      </Link>
    </div>
  );

  const account = (
    <div className="flex items-center gap-3 border-t border-paper/10 px-3 pt-4">
      {organization.logoUrl ? (
        <img src={organization.logoUrl} alt="" className="h-9 w-9 shrink-0 rounded-[3px] object-cover" />
      ) : (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] bg-card font-display text-lg text-ink">
          {initials(organization.name)}
        </span>
      )}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{organization.name}</p>
        <p className="truncate font-mono text-[11px] text-paper/50">{organization.email}</p>
      </div>
      <button
        type="button"
        aria-label="Log out"
        title="Log out"
        disabled={logoutMutation.isPending}
        onClick={() => logoutMutation.mutate()}
        className="flex h-11 w-11 shrink-0 items-center justify-center text-paper/70 hover:text-paper disabled:opacity-50"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M7 3H3.5v12H7M11 5.5 14.5 9 11 12.5M14.5 9H7" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-paper font-ui text-ink lg:flex">
      <aside className="hidden w-60 shrink-0 flex-col justify-between bg-ink px-5 pb-6 pt-7 text-paper lg:sticky lg:top-0 lg:flex lg:h-screen">
        <div className="flex flex-col gap-9">
          <Link to="/dashboard" className="px-3">
            <EventDeskLogo />
          </Link>
          {navigation}
        </div>
        {account}
      </aside>

      <header className="sticky top-0 z-40 bg-ink text-paper lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <Link to="/dashboard">
            <EventDeskLogo />
          </Link>
          <button
            type="button"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="rounded-[3px] border border-paper/25 px-3 py-1.5 text-sm"
          >
            {isMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
        {isMenuOpen && (
          <div className="flex flex-col gap-6 border-t border-paper/10 px-1 py-4">
            {navigation}
            {account}
          </div>
        )}
      </header>

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 lg:px-12 lg:py-10">
        <Outlet />
      </main>
    </div>
  );
}
