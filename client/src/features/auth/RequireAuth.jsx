import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { ErrorState } from '../../components/ErrorState';
import { PageSpinner } from '../../components/Spinner';
import { useCurrentOrg } from './useCurrentOrg';

// UI convenience only; the server enforces access on every request.
export function RequireAuth() {
  const location = useLocation();
  const { data: organization, isPending, error, refetch } = useCurrentOrg();

  if (isPending) return <PageSpinner />;
  if (error) {
    return (
      <div className="p-6">
        <ErrorState error={error} onRetry={refetch} />
      </div>
    );
  }
  if (!organization) return <Navigate to="/login" replace state={{ from: location.pathname }} />;

  return <Outlet />;
}
