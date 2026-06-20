import { useQuery, useMutation, useQueryClient, QueryKey } from '@tanstack/react-query';

export function useApi<T>(
  key: QueryKey,
  queryFn: () => Promise<T>,
  options?: { enabled?: boolean; staleTime?: number }
) {
  return useQuery({
    queryKey: key,
    queryFn,
    ...options,
  });
}

export function useMutate<T, V>(
  mutationFn: (variables: V) => Promise<T>,
  onSuccess?: () => void
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: (data) => {
      queryClient.invalidateQueries();
      onSuccess?.();
      return data;
    },
  });
}