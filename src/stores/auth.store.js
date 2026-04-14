import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(null)

  const isAuthenticated = computed(() => Boolean(token.value))
  const isStudent = computed(() => user.value?.type === 'student')
  const isInstructor = computed(() => user.value?.type === 'instructor')

  function setUser(nextUser, nextToken) {
    user.value = nextUser
    token.value = nextToken
    localStorage.setItem('edu_token', nextToken)
  }

  function clearAuth() {
    user.value = null
    token.value = null
    localStorage.removeItem('edu_token')
  }

  return {
    user,
    token,
    isAuthenticated,
    isStudent,
    isInstructor,
    setUser,
    clearAuth
  }
})
