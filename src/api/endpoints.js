export const endpoints = {
  health: '/health',
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    me: '/auth/me'
  },
  courses: {
    list: '/courses',
    mine: '/me/courses',
    detail: (id) => `/courses/${id}`,
    create: '/courses',
    update: (id) => `/courses/${id}`,
    publish: (id) => `/courses/${id}/publish`,
    unpublish: (id) => `/courses/${id}/unpublish`,
    createSession: (courseId) => `/courses/${courseId}/sessions`
  },
  sessions: {
    list: '/sessions',
    markCompleted: (id) => `/sessions/${id}/complete`
  },
  enrollments: {
    enroll: (courseId) => `/courses/${courseId}/enroll`,
    listMine: '/me/enrollments'
  },
  payouts: {
    balance: '/payouts/balance',
    requests: '/payouts/requests'
  }
}
