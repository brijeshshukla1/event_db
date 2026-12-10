import { Link } from 'react-router-dom';
import { LoginAside } from '../features/auth/LoginAside';
import { LoginForm } from '../features/auth/LoginForm';
import { AuthPageShell } from './AuthPageShell';

export function LoginPage() {
  return (
    <AuthPageShell
      aside={<LoginAside />}
      asideClassName="lg:w-[42%]"
      topLink={
        <>
          New organization?{' '}
          <Link to="/signup" className="font-medium text-ink underline underline-offset-2">
            Register it &mdash; takes 2 min
          </Link>
        </>
      }
    >
      <div className="w-full max-w-[400px]">
        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-ember">Organizer login</p>
        <h1 className="mt-3 font-display text-[3.5rem] leading-none tracking-tight">Welcome back.</h1>
        <p className="mb-10 mt-5 text-[15px] leading-relaxed text-muted">
          Pick up where you left off &mdash; your events, forms and registrations are right where you left them.
        </p>
        <LoginForm />
      </div>
    </AuthPageShell>
  );
}
