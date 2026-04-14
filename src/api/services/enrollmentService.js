import { endpoints } from '@/api/endpoints'

export function createEnrollmentService(apiClient) {
  return {
    enroll: (courseId) => apiClient.post(endpoints.enrollments.enroll(courseId)),
    listMine: () => apiClient.get(endpoints.enrollments.listMine)
  }
}
