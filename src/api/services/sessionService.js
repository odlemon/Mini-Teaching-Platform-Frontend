import { endpoints } from '@/api/endpoints'

export function createSessionService(apiClient) {
  return {
    list: (params) => apiClient.get(endpoints.sessions.list, { params }),
    markCompleted: (id) => apiClient.post(endpoints.sessions.markCompleted(id))
  }
}
