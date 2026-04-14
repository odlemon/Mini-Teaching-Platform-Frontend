import { computed, ref } from 'vue'
import { isPreviewMode } from '@/utils/preview'
import { unwrapData } from '@/utils/normalizers'
import { joinDisplayName } from '@/utils/userDisplay'

export function createUseAuth(authService, authStore, toast) {
  return function useAuth() {
    const loading = ref(false)
    const error = ref(null)

    const submitLogin = async (payload) => {
      loading.value = true
      error.value = null
      try {
        if (isPreviewMode) {
          const user = payload.email.includes('student')
            ? {
                id: 'u_student',
                role: 'user',
                type: 'student',
                email: payload.email,
                firstName: 'Sample',
                lastName: 'Student',
                displayName: 'Sample Student'
              }
            : {
                id: 'u_instructor',
                role: 'user',
                type: 'instructor',
                email: payload.email,
                firstName: 'Sample',
                lastName: 'Instructor',
                displayName: 'Sample Instructor'
              }
          authStore.setUser(user, 'preview-token')
          return user
        }
        const response = await authService.login(payload)
        const data = unwrapData(response)
        authStore.setUser(data.user, data.token)
        toast.show('Login successful', 'success')
        return data.user
      } catch (e) {
        error.value = e.message
        toast.show(e.message)
        throw e
      } finally {
        loading.value = false
      }
    }

    const submitRegister = async (payload) => {
      loading.value = true
      error.value = null
      try {
        if (isPreviewMode) {
          const displayName = joinDisplayName(payload.firstName, payload.lastName)
          const user = {
            id: `u_${Date.now()}`,
            role: 'user',
            type: payload.type,
            email: payload.email,
            firstName: payload.firstName?.trim(),
            lastName: payload.lastName?.trim(),
            displayName
          }
          authStore.setUser(user, 'preview-token')
          return user
        }
        const response = await authService.register(payload)
        const data = unwrapData(response)
        authStore.setUser(data.user, data.token)
        toast.show('Registration successful', 'success')
        return data.user
      } catch (e) {
        error.value = e.message
        toast.show(e.message)
        throw e
      } finally {
        loading.value = false
      }
    }

    const rehydrate = async () => {
      const token = localStorage.getItem('edu_token')
      if (!token) {
        authStore.clearAuth()
        return
      }
      loading.value = true
      try {
        if (isPreviewMode && token === 'preview-token') {
          authStore.setUser(
            {
              id: 'u_preview',
              role: 'user',
              type: 'student',
              email: 'preview@edu.app',
              firstName: 'Preview',
              lastName: 'User',
              displayName: 'Preview User'
            },
            token
          )
          return
        }
        authStore.token = token
        const response = await authService.me()
        const user = unwrapData(response)
        authStore.setUser(user, token)
      } catch {
        authStore.clearAuth()
      } finally {
        loading.value = false
      }
    }

    const logout = () => {
      authStore.clearAuth()
    }

    return {
      loading,
      error,
      user: computed(() => authStore.user),
      isAuthenticated: computed(() => authStore.isAuthenticated),
      submitLogin,
      submitRegister,
      rehydrate,
      logout
    }
  }
}
