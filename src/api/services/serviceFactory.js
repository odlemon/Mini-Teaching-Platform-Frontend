import { createAuthService } from './authService'
import { createCourseService } from './courseService'
import { createSessionService } from './sessionService'
import { createEnrollmentService } from './enrollmentService'
import { createPayoutService } from './payoutService'
import { createHealthService } from './healthService'

export function createServiceFactory(apiClient) {
  return {
    auth: createAuthService(apiClient),
    courses: createCourseService(apiClient),
    sessions: createSessionService(apiClient),
    enrollments: createEnrollmentService(apiClient),
    payouts: createPayoutService(apiClient),
    health: createHealthService(apiClient)
  }
}
