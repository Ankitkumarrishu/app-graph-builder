import { useQuery } from '@tanstack/react-query'
import { fetchGraph } from '@/api/mockApi'

export const graphQueryKey = (appId: string) => ['graph', appId] as const

export function useGraph(appId: string | null) {
  return useQuery({
    queryKey: appId ? graphQueryKey(appId) : ['graph', 'none'],
    queryFn: () => fetchGraph(appId!),
    enabled: appId !== null,
    staleTime: 30_000,
  })
}
