<template>
  <section class="space-y-4">
    <div class="flex items-center justify-between">
      <h2 class="text-2xl font-semibold text-slate-900">Sessions</h2>
      <AppButton @click="openCreateModal">Create Session</AppButton>
    </div>

    <AppTableSkeleton v-if="!initialLoaded" :columns="4" :rows="6" />

    <AppTable v-else>
      <thead class="bg-blue-50/70 text-slate-600">
        <tr>
          <th class="px-4 py-3 text-left font-semibold">Course</th>
          <th class="px-4 py-3 text-left font-semibold">Scheduled</th>
          <th class="px-4 py-3 text-left font-semibold">Duration</th>
          <th class="px-4 py-3 text-left font-semibold">Status</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="session in sessions" :key="session.id" class="border-t border-blue-100 hover:bg-blue-50/30">
          <td class="px-4 py-3">{{ resolveCourseTitle(session) }}</td>
          <td class="px-4 py-3">{{ formatDateTime(session.scheduledAt) }}</td>
          <td class="px-4 py-3">{{ session.durationMins }} mins</td>
          <td class="px-4 py-3">
            <div class="flex flex-wrap items-center gap-2">
              <AppBadge :tone="session.status === 'completed' ? 'success' : 'warning'">{{ session.status }}</AppBadge>
              <AppIconButton
                v-if="session.status === 'scheduled'"
                name="complete"
                label="Mark Complete"
                @click="openCompleteConfirm(session)"
              />
            </div>
          </td>
        </tr>
      </tbody>
    </AppTable>

    <AppModal :open="modalOpen" title="Create Session" @close="closeModal">
      <form class="space-y-4" @submit.prevent="submitSession">
        <div>
          <label class="mb-1.5 block text-sm font-semibold text-slate-700">Course</label>
          <select v-model="form.courseId" class="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100">
            <option value="" disabled>Select a course</option>
            <option v-for="course in courses" :key="course.id" :value="course.id">{{ course.title }}</option>
          </select>
          <p v-if="errors.courseId" class="mt-1.5 text-xs font-medium text-rose-600">{{ errors.courseId }}</p>
        </div>
        <AppInput v-model="form.scheduledAt" type="datetime-local" label="Date and Time" :error="errors.scheduledAt" />
        <AppInput v-model="form.durationMins" type="number" label="Duration (minutes)" :error="errors.durationMins" />
        <div class="flex justify-end">
          <AppButton type="submit" :loading="creating">Create Session</AppButton>
        </div>
      </form>
    </AppModal>

    <AppConfirmDialog
      :open="completeConfirmOpen"
      title="Mark session complete?"
      :message="completeConfirmMessage"
      confirm-text="Mark complete"
      :loading="completeConfirmLoading"
      @confirm="confirmComplete"
      @close="closeCompleteConfirm"
    />
  </section>
</template>

<script setup>
import { computed, inject, onMounted, onUnmounted, reactive, ref } from 'vue'
import * as yup from 'yup'
import AppTableSkeleton from '@/components/shared/AppTableSkeleton.vue'
import AppButton from '@/components/shared/AppButton.vue'
import AppModal from '@/components/shared/AppModal.vue'
import AppConfirmDialog from '@/components/shared/AppConfirmDialog.vue'
import AppInput from '@/components/shared/AppInput.vue'
import AppTable from '@/components/shared/AppTable.vue'
import AppBadge from '@/components/shared/AppBadge.vue'
import AppIconButton from '@/components/shared/AppIconButton.vue'
import { formatDateTime } from '@/utils/formatters'

const composables = inject('composables')
const { sessions, fetchMySessions, markCompleted } = composables.useSessions()
const { courses, loading: creating, fetchMyCourses, createSession } = composables.useCourses()

let refreshTimer = null
let refreshInFlight = false
const initialLoaded = ref(false)
const modalOpen = ref(false)
const completeConfirmOpen = ref(false)
const completeConfirmLoading = ref(false)
const pendingCompleteSession = ref(null)

const form = reactive({
  courseId: '',
  scheduledAt: '',
  durationMins: ''
})

const errors = reactive({
  courseId: '',
  scheduledAt: '',
  durationMins: ''
})

const completeConfirmMessage = computed(() => {
  const session = pendingCompleteSession.value
  if (!session) return ''
  return `${resolveCourseTitle(session)} · ${formatDateTime(session.scheduledAt)}`
})

const schema = yup.object({
  courseId: yup.string().required(),
  scheduledAt: yup.string().required(),
  durationMins: yup.number().integer().min(1).max(480).required()
})

const resetForm = () => {
  form.courseId = ''
  form.scheduledAt = ''
  form.durationMins = ''
}

const resetErrors = () => {
  errors.courseId = ''
  errors.scheduledAt = ''
  errors.durationMins = ''
}

const collectErrors = (validationError) => {
  resetErrors()
  validationError.inner.forEach((item) => {
    if (item.path) {
      errors[item.path] = item.message
    }
  })
}

const openCreateModal = async () => {
  await fetchMyCourses()
  resetForm()
  resetErrors()
  modalOpen.value = true
}

const closeModal = () => {
  modalOpen.value = false
}

const resolveCourseTitle = (session) => {
  if (session.courseTitle) return session.courseTitle
  const mapped = courses.value.find((course) => course.id === session.courseId)
  return mapped?.title || session.courseId || '-'
}

const openCompleteConfirm = (session) => {
  pendingCompleteSession.value = session
  completeConfirmOpen.value = true
}

const closeCompleteConfirm = () => {
  completeConfirmOpen.value = false
  pendingCompleteSession.value = null
}

const confirmComplete = async () => {
  const session = pendingCompleteSession.value
  if (!session) return
  completeConfirmLoading.value = true
  try {
    await markCompleted(session.id)
    await fetchMySessions()
    closeCompleteConfirm()
  } finally {
    completeConfirmLoading.value = false
  }
}

const submitSession = async () => {
  try {
    resetErrors()
    await schema.validate(form, { abortEarly: false })
    await createSession(form.courseId, {
      scheduledAt: form.scheduledAt,
      durationMins: Number(form.durationMins)
    })
    closeModal()
    await fetchMySessions()
  } catch (e) {
    if (e.name === 'ValidationError') {
      collectErrors(e)
    }
  }
}

onMounted(async () => {
  await Promise.all([fetchMySessions(), fetchMyCourses()])
  initialLoaded.value = true
  refreshTimer = setInterval(async () => {
    if (refreshInFlight) return
    refreshInFlight = true
    try {
      await fetchMySessions()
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
