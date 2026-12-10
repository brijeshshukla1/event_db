import { useQuery } from '@tanstack/react-query';
import { getMe } from '../../api/auth';

export const CURRENT_ORG_KEY = ['me'];

export function useCurrentOrg() {
  return useQuery({ queryKey: CURRENT_ORG_KEY, queryFn: getMe, staleTime: Infinity });
}
