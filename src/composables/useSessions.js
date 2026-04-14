import { computed, ref } from 'vue'
import { isPreviewMode, previewSessions } from '@/utils/preview'
import { normalizeSession, unwrapData } from '@/utils/normalizers'

export function createUseSessions(sessionService, sessionsStore, authStore, toast) {
  return function useSessions() {
    const loading = ref(false)
    const error = ref(null)

    const fetchMySessions = async () => {
      loading.value = true
      error.value = null
      try {
        if (isPreviewMode) {
          sessionsStore.setSessions(previewSessions.map(normalizeSession))
          return
        }
        const params = authStore.user?.type === 'instructor' ? { instructorId: authStore.user.id } : {}
        const response = await sessionService.list(params)
        const data = unwrapData(response)
        sessionsStore.setSessions((data || []).map(normalizeSession))
      } catch (e) {
        error.value = e.message
        toast.show(e.message)
      } finally {
        loading.value = false
      }
    }

    const markCompleted = async (id) => {
      loading.value = true
      error.value = null
      try {
        if (isPreviewMode) {
          sessionsStore.updateSession(normalizeSession({ ...sessionsStore.sessions.find((session) => session.id === id), status: 'completed' }))
          return
        }
        const response = await sessionService.markCompleted(id)
        sessionsStore.updateSession(normalizeSession(unwrapData(response)))
        toast.show('Session marked completed', 'success')
      } catch (e) {
        error.value = e.message
        toast.show(e.message)
      } finally {
        loading.value = false
      }
    }

    return {
      loading,
      error,
      sessions: computed(() => sessionsStore.sessions),
      fetchMySessions,
      markCompleted
    }
  }
}
