<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-white">
    <header class="sticky top-0 z-30 border-b border-blue-100/70 bg-white/85 backdrop-blur-lg">
      <div class="mx-auto flex justify-center px-4 py-4 sm:px-6">
        <div
          class="flex w-full max-w-2xl items-center justify-between gap-4 rounded-full border border-blue-100/90 bg-white/95 px-4 py-2.5 pl-5 shadow-md shadow-blue-900/5 sm:px-6"
        >
          <RouterLink to="/" class="flex items-center gap-2.5 text-slate-900">
            <span
              class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-700 text-sm font-bold text-white shadow-md shadow-indigo-600/25"
            >
              E
            </span>
            <span class="text-base font-bold tracking-tight">EduPlatform</span>
          </RouterLink>
          <RouterLink
            v-if="!isAuthenticated"
            to="/login"
            class="shrink-0 rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
          >
            Sign in
          </RouterLink>
          <div v-else class="flex shrink-0 items-center gap-4 text-sm">
            <RouterLink :to="dashboardPath" class="font-semibold text-slate-600 transition hover:text-indigo-700">
              Dashboard
            </RouterLink>
            <button
              type="button"
              class="font-medium text-slate-500 transition hover:text-slate-800"
              @click="signOut"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    </header>
    <RouterView />
  </div>
</template>

<script setup>
import { computed, inject } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'

const router = useRouter()
const composables = inject('composables')
const { isAuthenticated, user, logout } = composables.useAuth()

const dashboardPath = computed(() => (user.value?.type === 'instructor' ? '/instructor/courses' : '/student/courses'))

const signOut = () => {
  logout()
  router.push('/')
}
</script>
