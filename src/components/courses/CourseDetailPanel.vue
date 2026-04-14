<template>
  <div class="space-y-4">
    <div>
      <p class="text-sm leading-relaxed text-slate-600">{{ course.description }}</p>
      <p class="mt-3 text-sm font-medium text-slate-700">
        <span class="font-semibold text-slate-900">Instructor</span>
        · {{ formatInstructorName(course, viewerId) }}
      </p>
      <p class="mt-2 text-base font-semibold text-slate-900">{{ formatMoney(course.price) }}</p>
    </div>
    <div v-if="showEnroll">
      <AppButton
        class="w-full sm:w-auto"
        :loading="enrollmentLoading"
        :disabled="isEnrolled"
        @click="$emit('enroll')"
      >
        {{ isEnrolled ? 'Enrolled' : 'Enroll' }}
      </AppButton>
    </div>
    <div class="space-y-2">
      <h4 class="text-sm font-semibold text-slate-700">Sessions</h4>
      <div v-if="displaySessions.length" class="space-y-2">
        <SessionCard v-for="session in displaySessions" :key="session.id" :session="session" />
      </div>
      <p v-else class="text-sm text-slate-500">No sessions scheduled yet.</p>
    </div>
  </div>
</template>

<script setup>
import { computed, inject } from 'vue'
import AppButton from '@/components/shared/AppButton.vue'
import SessionCard from '@/components/sessions/SessionCard.vue'
import { formatInstructorName, formatMoney } from '@/utils/formatters'

const composables = inject('composables')
const { user } = composables.useAuth()
const viewerId = computed(() => user.value?.id)

const props = defineProps({
  course: { type: Object, required: true },
  sessions: { type: Array, default: () => [] },
  showEnroll: { type: Boolean, default: false },
  isEnrolled: { type: Boolean, default: false },
  enrollmentLoading: { type: Boolean, default: false }
})

defineEmits(['enroll'])

const displaySessions = computed(() => {
  if (props.sessions?.length) return props.sessions
  return props.course?.sessions || []
})
</script>
