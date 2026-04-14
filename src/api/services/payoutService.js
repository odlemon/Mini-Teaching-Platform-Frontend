import { endpoints } from '@/api/endpoints'

export function createPayoutService(apiClient) {
  return {
    getBalance: () => apiClient.get(endpoints.payouts.balance),
    createRequest: () => apiClient.post(endpoints.payouts.requests),
    listInstructorRequests: (params) => apiClient.get(endpoints.payouts.requests, { params })
  }
}
