<template>
  <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
    <div class="mb-2 flex items-center justify-between gap-3">
      <h4 class="font-semibold text-slate-800">{{ session.courseTitle || 'Course' }}</h4>
      <AppBadge :tone="session.status === 'completed' ? 'success' : 'warning'">{{ session.status }}</AppBadge>
    </div>
    <p class="text-sm text-slate-600">{{ formatDateTime(session.scheduledAt) }}</p>
    <p class="text-sm text-slate-500">{{ session.durationMins ?? session.durationMinutes }} minutes</p>
    <slot />
  </div>
</template>

<script setup>
import AppBadge from '@/components/shared/AppBadge.vue'
import { formatDateTime } from '@/utils/formatters'

defineProps({
  session: { type: Object, required: true }
})
</script>
