export function createAuthGuard(authStore) {
  return () => {
    if (!authStore.isAuthenticated) {
      return '/login'
    }
    return true
  }
}

export function createTypeGuard(authStore, requiredType) {
  return () => {
    if (authStore.user?.type !== requiredType) {
      return createHomeRedirect(authStore)()
    }
    return true
  }
}

export function createHomeRedirect(authStore) {
  return () => {
    if (!authStore.isAuthenticated) {
      return '/login'
    }
    if (authStore.user?.type === 'student') {
      return '/student/courses'
    }
    if (authStore.user?.type === 'instructor') {
      return '/instructor/courses'
    }
    return '/login'
  }
}
