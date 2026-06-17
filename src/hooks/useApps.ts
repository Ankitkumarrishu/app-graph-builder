import { useQuery } from '@tanstack/react-query'
import { fetchApps } from '@/api/mockApi'

export const appsQueryKey = ['apps'] as const

export function useApps() {
  return useQuery({
    queryKey: appsQueryKey,
    queryFn: fetchApps,
    staleTime: 60_000,
  })
}
