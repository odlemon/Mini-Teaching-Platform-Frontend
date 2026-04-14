<template>
  <section class="space-y-4">
    <h2 class="text-2xl font-semibold text-slate-900">My Courses</h2>

    <AppTableSkeleton v-if="!initialLoaded" :columns="6" :rows="5" />

    <AppTable v-else>
      <thead class="bg-blue-50/70 text-slate-600">
        <tr>
          <th class="px-4 py-3 text-left font-semibold">Course</th>
          <th class="px-4 py-3 text-left font-semibold">Price</th>
          <th class="px-4 py-3 text-left font-semibold">Enrolled</th>
          <th class="px-4 py-3 text-left font-semibold">Upcoming</th>
          <th class="px-4 py-3 text-left font-semibold">Completed</th>
          <th class="px-4 py-3 text-left font-semibold">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="enrollment in enrollments" :key="enrollment.id" class="border-t border-blue-100 hover:bg-blue-50/30">
          <td class="px-4 py-3">
            <p class="font-medium text-slate-900">{{ enrollment.course.title }}</p>
            <p class="text-xs text-slate-500 line-clamp-1">{{ enrollment.course.description }}</p>
            <p class="mt-1 text-xs font-medium text-slate-600">
              Instructor · {{ formatInstructorName(enrollment.course, user?.id) }}
            </p>
          </td>
          <td class="px-4 py-3">{{ formatMoney(enrollment.course.price) }}</td>
          <td class="px-4 py-3">{{ formatDateTime(enrollment.enrolledAt) }}</td>
          <td class="px-4 py-3">{{ enrollment.sessions.filter((item) => item.status !== 'completed').length }}</td>
          <td class="px-4 py-3">{{ enrollment.sessions.filter((item) => item.status === 'completed').length }}</td>
          <td class="px-4 py-3">
            <div class="flex gap-2">
              <AppIconButton name="view" label="View Sessions" @click="openSessions(enrollment)" />
            </div>
          </td>
        </tr>
      </tbody>
    </AppTable>

    <AppModal :open="sessionsModalOpen" title="Course Sessions" @close="closeSessions">
      <div v-if="selectedEnrollment" class="space-y-5">
        <div class="rounded-2xl border border-blue-100 bg-blue-50/40 p-4">
          <h3 class="text-lg font-semibold text-slate-900">{{ selectedEnrollment.course.title }}</h3>
          <p class="mt-1 text-sm text-slate-600">{{ selectedEnrollment.course.description }}</p>
          <div class="mt-4 grid gap-2 text-xs sm:grid-cols-2 lg:grid-cols-4">
            <div class="rounded-lg border border-blue-100 bg-white px-3 py-2 text-slate-600">
              <p class="font-semibold text-slate-800">Instructor</p>
              <p class="mt-1 font-medium text-slate-800">{{ formatInstructorName(selectedEnrollment.course, user?.id) }}</p>
            </div>
            <div class="rounded-lg border border-blue-100 bg-white px-3 py-2 text-slate-600">
              <p class="font-semibold text-slate-800">Price</p>
              <p class="mt-1">{{ formatMoney(selectedEnrollment.course.price) }}</p>
            </div>
            <div class="rounded-lg border border-blue-100 bg-white px-3 py-2 text-slate-600">
              <p class="font-semibold text-slate-800">Enrolled</p>
              <p class="mt-1">{{ formatDateTime(selectedEnrollment.enrolledAt) }}</p>
            </div>
            <div class="rounded-lg border border-blue-100 bg-white px-3 py-2 text-slate-600">
              <p class="font-semibold text-slate-800">Total Sessions</p>
              <p class="mt-1">{{ selectedEnrollment.sessions.length }}</p>
            </div>
          </div>
        </div>

        <div class="grid gap-4 md:grid-cols-2">
          <div class="space-y-2 rounded-2xl border border-blue-100 bg-white p-3">
            <p class="text-sm font-semibold text-slate-700">Upcoming</p>
            <div v-if="upcomingSessions.length" class="space-y-2">
              <SessionCard v-for="session in upcomingSessions" :key="session.id" :session="session" />
            </div>
            <p v-else class="py-4 text-sm text-slate-500">No upcoming sessions</p>
          </div>
          <div class="space-y-2 rounded-2xl border border-blue-100 bg-white p-3">
            <p class="text-sm font-semibold text-slate-700">Completed</p>
            <div v-if="completedSessions.length" class="space-y-2">
              <SessionCard v-for="session in completedSessions" :key="session.id" :session="session" />
            </div>
            <p v-else class="py-4 text-sm text-slate-500">No completed sessions</p>
          </div>
        </div>
      </div>
    </AppModal>
  </section>
</template>

<script setup>
import { computed, inject, onMounted, onUnmounted, ref } from 'vue'
import AppTable from '@/components/shared/AppTable.vue'
import AppTableSkeleton from '@/components/shared/AppTableSkeleton.vue'
import AppIconButton from '@/components/shared/AppIconButton.vue'
import AppModal from '@/components/shared/AppModal.vue'
import SessionCard from '@/components/sessions/SessionCard.vue'
import { formatDateTime, formatInstructorName, formatMoney } from '@/utils/formatters'

const composables = inject('composables')
const { user } = composables.useAuth()
const { enrollments, fetchMyEnrollments } = composables.useEnrollments()
let refreshTimer = null
let refreshInFlight = false
const initialLoaded = ref(false)
const sessionsModalOpen = ref(false)
const selectedEnrollment = ref(null)

const upcomingSessions = computed(() =>
  (selectedEnrollment.value?.sessions || []).filter((item) => item.status !== 'completed')
)

const completedSessions = computed(() =>
  (selectedEnrollment.value?.sessions || []).filter((item) => item.status === 'completed')
)

const openSessions = (enrollment) => {
  selectedEnrollment.value = enrollment
  sessionsModalOpen.value = true
}

const closeSessions = () => {
  sessionsModalOpen.value = false
  selectedEnrollment.value = null
}

onMounted(async () => {
  await fetchMyEnrollments()
  initialLoaded.value = true
  refreshTimer = setInterval(async () => {
    if (refreshInFlight) return
    refreshInFlight = true
    try {
      await fetchMyEnrollments()
    } finally {
      refreshInFlight = false
    }
  }, 15000)
})

onUnmounted(() => {
  if (refreshTimer) {
    clearInterval(refreshTimer)
  }
})
</script>
