import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { getDashboard } from '../api/dashboard';
import { ErrorState } from '../components/ErrorState';
import { PageHeader } from '../components/PageHeader';
import { PageSpinner } from '../components/Spinner';
import { useCurrentOrg } from '../features/auth/useCurrentOrg';
import { EventSummaryList } from '../features/dashboard/EventSummaryList';
import { RecentRegistrations } from '../features/dashboard/RecentRegistrations';
import { StatCard } from '../features/dashboard/StatCard';

export function DashboardPage() {
  const { data: organization } = useCurrentOrg();
  const { data: dashboard, isPending, error, refetch } = useQuery({ queryKey: ['dashboard'], queryFn: getDashboard });

  return (
    <div>
      <PageHeader
        title={`Welcome, ${organization.name}`}
        description="Here is how your events are doing."
        actions={
          <Link to="/events/new" className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
            Create event
          </Link>
        }
      />
      {isPending && <PageSpinner />}
      {error && <ErrorState error={error} onRetry={refetch} />}
      {dashboard && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard label="Total events" value={dashboard.stats.totalEvents} />
            <StatCard label="Active events" value={dashboard.stats.activeEvents} />
            <StatCard label="Total registrations" value={dashboard.stats.totalRegistrations} />
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <EventSummaryList title="Upcoming events" events={dashboard.upcomingEvents} emptyText="No upcoming events. Create one to get started." />
            <RecentRegistrations registrations={dashboard.recentRegistrations} />
          </div>
          <EventSummaryList title="Past events" events={dashboard.pastEvents} emptyText="Past events will appear here." />
        </div>
      )}
    </div>
  );
}
