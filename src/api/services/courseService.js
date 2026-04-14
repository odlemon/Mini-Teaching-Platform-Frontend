import { endpoints } from '@/api/endpoints'

export function createCourseService(apiClient) {
  return {
    listPublished: () => apiClient.get(endpoints.courses.list),
    getById: (id) => apiClient.get(endpoints.courses.detail(id)),
    listMine: () => apiClient.get(endpoints.courses.mine),
    create: (payload) => apiClient.post(endpoints.courses.create, payload),
    update: (id, payload) => apiClient.patch(endpoints.courses.update(id), payload),
    publish: (id) => apiClient.post(endpoints.courses.publish(id)),
    unpublish: (id) => apiClient.post(endpoints.courses.unpublish(id)),
    createSession: (id, payload) => apiClient.post(endpoints.courses.createSession(id), payload)
  }
}
