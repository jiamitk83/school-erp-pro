import { useQuery } from '@tanstack/react-query';
import { getParents, getParent, type Parent, type ParentsResponse } from '../services/parentService';

export function useParents(page = 1, limit = 10, search?: string) {
  return useQuery({
    queryKey: ['parents', page, limit, search],
    queryFn: () => getParents(page, limit, search),
  });
}

export function useParent(id: string) {
  return useQuery({
    queryKey: ['parent', id],
    queryFn: () => getParent(id),
    enabled: !!id,
  });
}