import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      // A 404 or 401 will not fix itself; only retry network-level failures.
      retry: (failureCount, error) => !error.response && failureCount < 2,
      refetchOnWindowFocus: false,
    },
  },
});
