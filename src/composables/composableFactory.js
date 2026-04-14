import { createUseAuth } from './useAuth'
import { createUseCourses } from './useCourses'
import { createUseSessions } from './useSessions'
import { createUseEnrollments } from './useEnrollments'
import { createUsePayouts } from './usePayouts'
import { useToast } from './useToast'

export function createComposableFactory(services, stores) {
  const toast = useToast()
  return {
    useAuth: createUseAuth(services.auth, stores.auth, toast),
    useCourses: createUseCourses(services.courses, stores.courses, stores.auth, toast),
    useSessions: createUseSessions(services.sessions, stores.sessions, stores.auth, toast),
    useEnrollments: createUseEnrollments(services.enrollments, services.courses, stores.enrollments, toast),
    usePayouts: createUsePayouts(services.payouts, stores.payouts, stores.auth, toast)
  }
}
