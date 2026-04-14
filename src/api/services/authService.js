import { endpoints } from '@/api/endpoints'

export function createAuthService(apiClient) {
  return {
    login: (payload) => apiClient.post(endpoints.auth.login, payload),
    register: (payload) => apiClient.post(endpoints.auth.register, payload),
    me: () => apiClient.get(endpoints.auth.me)
  }
}
