<template>
  <AppShellLayout
    sidebar-title="Instructor Portal"
    topbar-title="Instructor Workspace"
    topbar-subtitle="Manage courses, sessions, and payouts"
    :nav-items="navItems"
    :profile="user"
    profile-route="/instructor/profile"
    @logout="handleLogout"
  >
    <div class="mb-4 flex flex-wrap gap-2 rounded-xl border border-blue-100 bg-white p-2 md:hidden">
      <RouterLink class="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-blue-50" to="/instructor/courses">Courses</RouterLink>
      <RouterLink class="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-blue-50" to="/instructor/sessions">Sessions</RouterLink>
      <RouterLink class="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-blue-50" to="/instructor/payouts">Payouts</RouterLink>
      <RouterLink class="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-blue-50" to="/instructor/profile">Profile</RouterLink>
    </div>
    <main>
      <RouterView />
    </main>
  </AppShellLayout>
</template>

<script setup>
import { computed, inject } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'
import AppShellLayout from '@/components/shared/AppShellLayout.vue'

const router = useRouter()
const composables = inject('composables')
const { logout, user } = composables.useAuth()

const navItems = computed(() => [
  { label: 'Courses', to: '/instructor/courses' },
  { label: 'Sessions', to: '/instructor/sessions' },
  { label: 'Payouts', to: '/instructor/payouts' },
  { label: 'Profile', to: '/instructor/profile' }
])

function handleLogout() {
  logout()
  router.push('/login')
}
</script>
