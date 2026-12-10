import { Link } from 'react-router-dom';
import { SignupAside } from '../features/auth/SignupAside';
import { SignupForm } from '../features/auth/SignupForm';
import { AuthPageShell } from './AuthPageShell';

export function SignupPage() {
  return (
    <AuthPageShell
      aside={<SignupAside />}
      asideClassName="lg:w-[36%]"
      topLink={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-ink underline underline-offset-2">
            Log in
          </Link>
        </>
      }
    >
      <div className="w-full max-w-[540px]">
        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-ember">New organizer</p>
        <h1 className="mt-3 font-display text-[3rem] leading-none tracking-tight">Set up your organization.</h1>
        <p className="mb-12 mt-5 text-[15px] leading-relaxed text-muted">
          This is what attendees see on every event page you publish &mdash; you can change any of it later from Settings.
        </p>
        <SignupForm />
      </div>
    </AuthPageShell>
  );
}
