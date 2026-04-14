<template>
  <header class="sticky top-0 z-20 border-b border-blue-100 bg-white/95 backdrop-blur">
    <div class="flex items-center justify-between px-4 py-3 md:px-6">
      <div>
        <h2 class="text-base font-semibold text-slate-900">{{ title }}</h2>
        <p class="text-xs text-slate-500">{{ subtitle }}</p>
      </div>
      <div class="flex items-center gap-3">
        <button class="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 hover:bg-slate-50" @click="menuOpen = !menuOpen">
          <span class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-semibold text-white">
            {{ initials }}
          </span>
          <span class="hidden text-sm font-medium text-slate-700 sm:block">{{ displayName }}</span>
        </button>
      </div>
    </div>
    <div v-if="menuOpen" class="absolute right-4 top-16 z-30 w-56 rounded-xl border border-slate-200 bg-white p-3 shadow-lg md:right-6">
      <p class="text-sm font-semibold text-slate-900">{{ displayName }}</p>
      <p class="mt-0.5 text-xs text-slate-500">{{ profile?.email || 'user@edu.local' }}</p>
      <p class="mt-2 text-xs font-medium text-slate-600">{{ profileRole }}</p>
      <RouterLink
        :to="profileRoute"
        class="mt-3 block w-full rounded-lg bg-blue-50 px-3 py-2 text-center text-sm font-medium text-blue-700 hover:bg-blue-100"
        @click="menuOpen = false"
      >
        View Profile
      </RouterLink>
      <button class="mt-3 w-full rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200" @click="$emit('logout')">
        Logout
      </button>
    </div>
  </header>
</template>

<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { resolveUserDisplayName, userInitials } from '@/utils/userDisplay'

const props = defineProps({
  title: { type: String, default: '' },
  subtitle: { type: String, default: '' },
  profile: { type: Object, default: null },
  profileRoute: { type: String, default: '/' }
})

defineEmits(['logout'])

const menuOpen = ref(false)

const displayName = computed(() => resolveUserDisplayName(props.profile))

const initials = computed(() => userInitials(props.profile))

const profileRole = computed(() => {
  if (props.profile?.type === 'student') return 'Student'
  if (props.profile?.type === 'instructor') return 'Instructor'
  return 'User'
})
</script>
