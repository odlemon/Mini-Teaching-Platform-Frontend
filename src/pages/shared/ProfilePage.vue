<template>
  <section class="space-y-5">
    <h2 class="text-2xl font-semibold text-slate-900">Profile</h2>

    <div class="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
      <div class="flex items-center gap-4">
        <div class="inline-flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
          {{ initials }}
        </div>
        <div>
          <p class="text-lg font-semibold text-slate-900">{{ displayName }}</p>
          <p class="text-sm text-slate-500">{{ user?.email || '-' }}</p>
        </div>
      </div>

      <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div class="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p class="text-xs uppercase tracking-wide text-slate-500">First name</p>
          <p class="mt-1 text-sm font-semibold text-slate-800">{{ user?.firstName || '—' }}</p>
        </div>
        <div class="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p class="text-xs uppercase tracking-wide text-slate-500">Last name</p>
          <p class="mt-1 text-sm font-semibold text-slate-800">{{ user?.lastName || '—' }}</p>
        </div>
        <div class="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p class="text-xs uppercase tracking-wide text-slate-500">Role</p>
          <p class="mt-1 text-sm font-semibold text-slate-800">{{ roleLabel }}</p>
        </div>
        <div class="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p class="text-xs uppercase tracking-wide text-slate-500">Account Type</p>
          <p class="mt-1 text-sm font-semibold text-slate-800">{{ user?.type || '-' }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, inject } from 'vue'
import { resolveUserDisplayName, userInitials } from '@/utils/userDisplay'

const composables = inject('composables')
const { user } = composables.useAuth()

const displayName = computed(() => resolveUserDisplayName(user.value))

const initials = computed(() => userInitials(user.value))

const roleLabel = computed(() => {
  if (user.value?.type === 'instructor') return 'Instructor'
  if (user.value?.type === 'student') return 'Student'
  return 'User'
})
</script>
