import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { logout } from '../api/auth';
import { useCurrentOrg } from '../features/auth/useCurrentOrg';
import { Button } from './Button';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/events', label: 'Events' },
  { to: '/events/new', label: 'Create event' },
];

const navLinkClassName = ({ isActive }) =>
  `block rounded-md px-3 py-2 text-sm font-medium ${
    isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
  }`;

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

  const navigation = (
    <nav className="space-y-1">
      {NAV_ITEMS.map((item) => (
        <NavLink key={item.to} to={item.to} end className={navLinkClassName} onClick={() => setIsMenuOpen(false)}>
          {item.label}
        </NavLink>
      ))}
    </nav>
  );

  const account = (
    <div className="flex items-center gap-3 border-t border-slate-200 pt-4">
      {organization.logoUrl ? (
        <img src={organization.logoUrl} alt="" className="h-9 w-9 rounded-full object-cover" />
      ) : (
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
          {organization.name.charAt(0).toUpperCase()}
        </span>
      )}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-slate-900">{organization.name}</p>
        <p className="truncate text-xs text-slate-500">{organization.email}</p>
      </div>
      <Button variant="ghost" size="sm" isLoading={logoutMutation.isPending} onClick={() => logoutMutation.mutate()}>
        Log out
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-slate-200 bg-white p-4 lg:flex lg:sticky lg:top-0 lg:h-screen">
        <div className="space-y-6">
          <Link to="/dashboard" className="block px-3 text-lg font-semibold text-indigo-700">
            EventDesk
          </Link>
          {navigation}
        </div>
        {account}
      </aside>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <Link to="/dashboard" className="text-lg font-semibold text-indigo-700">
            EventDesk
          </Link>
          <Button variant="secondary" size="sm" aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? 'Close' : 'Menu'}
          </Button>
        </div>
        {isMenuOpen && (
          <div className="space-y-4 border-t border-slate-200 p-4">
            {navigation}
            {account}
          </div>
        )}
      </header>

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
        <Outlet />
      </main>
    </div>
  );
}
