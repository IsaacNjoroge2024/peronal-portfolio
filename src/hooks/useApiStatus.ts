import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/lib/api'

export function useApiStatus() {
    return useQuery({
        queryKey: ['api-status'],
        queryFn: () => apiClient.checkHealth(),
        refetchInterval: 30000, // Check every 30 seconds
        retry: 1,
    })
}