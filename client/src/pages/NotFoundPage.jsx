import { Link } from 'react-router-dom';

export function NotFoundPage({ message = 'The page you are looking for does not exist.' }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
      <p className="text-5xl font-bold text-slate-300">404</p>
      <h1 className="mt-4 text-xl font-semibold text-slate-900">Not found</h1>
      <p className="mt-2 text-slate-600">{message}</p>
      <Link to="/" className="mt-6 text-sm font-medium text-indigo-700 hover:underline">
        Go to homepage
      </Link>
    </div>
  );
}
