import { useQuery } from '@tanstack/react-query';
import { getDashboard } from '../api/dashboard';
import { ErrorState } from '../components/ErrorState';
import { PageSpinner } from '../components/Spinner';
import { useCurrentOrg } from '../features/auth/useCurrentOrg';
import { DashboardHeader } from '../features/dashboard/DashboardHeader';
import { FirstRunDashboard } from '../features/dashboard/FirstRunDashboard';
import { PastEvents } from '../features/dashboard/PastEvents';
import { RecentRegistrations } from '../features/dashboard/RecentRegistrations';
import { StatsStrip } from '../features/dashboard/StatsStrip';
import { UpcomingEvents } from '../features/dashboard/UpcomingEvents';

export function DashboardPage() {
  const { data: organization } = useCurrentOrg();
  const { data: dashboard, isPending, error, refetch } = useQuery({ queryKey: ['dashboard'], queryFn: getDashboard });

  if (isPending) return <PageSpinner />;
  if (error) return <ErrorState error={error} onRetry={refetch} />;

  return (
    <div className="mx-auto max-w-[1120px]">
      {dashboard.stats.totalEvents === 0 ? (
        <FirstRunDashboard organizationName={organization.name} />
      ) : (
        <div className="flex flex-col gap-9">
          <DashboardHeader organizationName={organization.name} stats={dashboard.stats} />
          <StatsStrip stats={dashboard.stats} />
          <div className="flex flex-wrap gap-10">
            <div className="min-w-0 flex-[1_1_420px]">
              <UpcomingEvents events={dashboard.upcomingEvents} />
            </div>
            <div className="min-w-0 flex-[1.3_1_480px]">
              <RecentRegistrations registrations={dashboard.recentRegistrations} />
            </div>
          </div>
          <PastEvents events={dashboard.pastEvents} />
        </div>
      )}
    </div>
  );
}
