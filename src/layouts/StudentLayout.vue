<template>
  <AppShellLayout
    sidebar-title="Student Portal"
    topbar-title="Student Workspace"
    topbar-subtitle="Browse courses and track your learning"
    :nav-items="navItems"
    :profile="user"
    profile-route="/student/profile"
    @logout="handleLogout"
  >
    <div class="mb-4 flex gap-2 rounded-xl border border-blue-100 bg-white p-2 md:hidden">
      <RouterLink class="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-blue-50" to="/student/courses">Courses</RouterLink>
      <RouterLink class="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-blue-50" to="/student/my-courses">My Courses</RouterLink>
      <RouterLink class="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-blue-50" to="/student/profile">Profile</RouterLink>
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
  { label: 'Courses', to: '/student/courses' },
  { label: 'My Courses', to: '/student/my-courses' },
  { label: 'Profile', to: '/student/profile' }
])

function handleLogout() {
  logout()
  router.push('/login')
}
</script>
