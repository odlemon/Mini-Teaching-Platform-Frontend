import { useAuthStore } from './auth.store'
import { useCoursesStore } from './courses.store'
import { useSessionsStore } from './sessions.store'
import { useEnrollmentsStore } from './enrollments.store'
import { usePayoutsStore } from './payouts.store'

export function createStoreFactory() {
  return {
    auth: useAuthStore(),
    courses: useCoursesStore(),
    sessions: useSessionsStore(),
    enrollments: useEnrollmentsStore(),
    payouts: usePayoutsStore()
  }
}
