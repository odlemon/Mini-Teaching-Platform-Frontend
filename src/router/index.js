import { createRouter, createWebHistory } from 'vue-router'
import { publicRoutes } from './routes/public.routes'
import { studentRoutes } from './routes/student.routes'
import { instructorRoutes } from './routes/instructor.routes'
import { createAuthGuard, createHomeRedirect, createTypeGuard } from './guards'

const APP_DOCUMENT_TITLE = 'EduPlatform'

export default function createAppRouter(authStore) {
  const router = createRouter({
    history: createWebHistory(),
    routes: [
      publicRoutes,
      studentRoutes,
      instructorRoutes
    ]
  })

  const authGuard = createAuthGuard(authStore)

  router.afterEach((to) => {
    const leaf = [...to.matched].reverse().find((r) => r.meta?.title != null)
    const pageTitle = leaf?.meta?.title
    document.title = pageTitle ? `${pageTitle} · ${APP_DOCUMENT_TITLE}` : APP_DOCUMENT_TITLE
  })

  router.beforeEach((to) => {
    if (to.meta.guestOnly && authStore.isAuthenticated) {
      return createHomeRedirect(authStore)()
    }
    if (to.meta.requiresAuth) {
      const authResult = authGuard(to)
      if (authResult !== true) {
        return authResult
      }
      if (to.meta.type) {
        return createTypeGuard(authStore, to.meta.type)()
      }
    }
    return true
  })

  return router
}
