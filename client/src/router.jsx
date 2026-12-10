import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppLayout } from './components/AppLayout';
import { RequireAuth } from './features/auth/RequireAuth';
import { EventLayout } from './features/events/EventLayout';
import { DashboardPage } from './pages/DashboardPage';
import { EventCreatePage } from './pages/EventCreatePage';
import { EventDetailsPage } from './pages/EventDetailsPage';
import { EventFormPage } from './pages/EventFormPage';
import { EventLandingPage } from './pages/EventLandingPage';
import { EventOverviewPage } from './pages/EventOverviewPage';
import { EventsPage } from './pages/EventsPage';
import { EventTicketsPage } from './pages/EventTicketsPage';
import { LoginPage } from './pages/LoginPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PublicEventPage } from './pages/PublicEventPage';
import { RegistrationConfirmationPage } from './pages/RegistrationConfirmationPage';
import { SignupPage } from './pages/SignupPage';

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/dashboard" replace /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/signup', element: <SignupPage /> },
  { path: '/event/:slug', element: <PublicEventPage /> },
  { path: '/event/:slug/confirmation', element: <RegistrationConfirmationPage /> },
  {
    element: <RequireAuth />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/dashboard', element: <DashboardPage /> },
          { path: '/events', element: <EventsPage /> },
          { path: '/events/new', element: <EventCreatePage /> },
          {
            path: '/events/:eventId',
            element: <EventLayout />,
            children: [
              { index: true, element: <EventOverviewPage /> },
              { path: 'details', element: <EventDetailsPage /> },
              { path: 'tickets', element: <EventTicketsPage /> },
              { path: 'form', element: <EventFormPage /> },
              { path: 'landing', element: <EventLandingPage /> },
            ],
          },
        ],
      },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
]);
