import { endpoints } from '@/api/endpoints'

export function createHealthService(apiClient) {
  return {
    check: () => apiClient.get(endpoints.health)
  }
}
