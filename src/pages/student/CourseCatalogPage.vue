<template>
  <section class="space-y-4">
    <div class="flex items-center justify-between">
      <h2 class="text-2xl font-semibold text-slate-900">Course Catalog</h2>
    </div>

    <AppTableSkeleton v-if="!initialLoaded" :columns="5" :rows="6" />

    <AppTable v-else>
      <thead class="bg-blue-50/70 text-slate-600">
        <tr>
          <th class="px-4 py-3 text-left font-semibold">Course</th>
          <th class="px-4 py-3 text-left font-semibold">Instructor</th>
          <th class="px-4 py-3 text-left font-semibold">Price</th>
          <th class="px-4 py-3 text-left font-semibold">Status</th>
          <th class="px-4 py-3 text-left font-semibold">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="course in courses" :key="course.id" class="border-t border-blue-100 hover:bg-blue-50/30">
          <td class="px-4 py-3">
            <p class="font-medium text-slate-900">{{ course.title }}</p>
            <p class="text-xs text-slate-500 line-clamp-1">{{ course.description }}</p>
          </td>
          <td class="px-4 py-3">{{ formatInstructorName(course, user?.id) }}</td>
          <td class="px-4 py-3">{{ formatMoney(course.price) }}</td>
          <td class="px-4 py-3">
            <CourseStatusBadge :status="course.status" />
          </td>
          <td class="px-4 py-3">
            <div class="flex flex-wrap gap-2">
              <AppIconButton name="view" label="View Details" @click="openDetail(course)" />
              <AppIconButton
                name="enroll"
                label="Enroll"
                :disabled="enrolling || isEnrolled(course.id)"
                :loading="enrollingCourseId === course.id"
                @click="openEnrollConfirm(course)"
              />
            </div>
          </td>
        </tr>
      </tbody>
    </AppTable>

    <AppModal :open="detailOpen" :title="detailTitle" @close="closeDetail">
      <AppSpinner v-if="detailLoading" />
      <CourseDetailPanel
        v-else-if="detailCourse"
        :course="detailCourse"
        :sessions="detailSessions"
        :show-enroll="true"
        :is-enrolled="isEnrolled(detailCourse.id)"
        :enrollment-loading="detailEnrolling"
        @enroll="openEnrollConfirm(detailCourse)"
      />
    </AppModal>

    <AppConfirmDialog
      :open="enrollConfirmOpen"
      title="Confirm enrollment"
      :message="enrollConfirmMessage"
      confirm-text="Enroll"
      :loading="confirmEnrolling"
      @confirm="confirmEnroll"
      @close="closeEnrollConfirm"
    />
  </section>
</template>

<script setup>
import { computed, inject, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppSpinner from '@/components/shared/AppSpinner.vue'
import AppIconButton from '@/components/shared/AppIconButton.vue'
import AppTable from '@/components/shared/AppTable.vue'
import AppTableSkeleton from '@/components/shared/AppTableSkeleton.vue'
import AppModal from '@/components/shared/AppModal.vue'
import AppConfirmDialog from '@/components/shared/AppConfirmDialog.vue'
import CourseStatusBadge from '@/components/courses/CourseStatusBadge.vue'
import CourseDetailPanel from '@/components/courses/CourseDetailPanel.vue'
import { formatInstructorName, formatMoney } from '@/utils/formatters'

const route = useRoute()
const router = useRouter()
const composables = inject('composables')
const { user } = composables.useAuth()
const { courses, loading, fetchPublishedCourses, fetchCourseById, currentCourse } = composables.useCourses()
const { enrollments, loading: enrollmentsLoading, fetchMyEnrollments, enroll } = composables.useEnrollments()

const initialLoaded = ref(false)
const enrollingCourseId = ref(null)
const enrolling = computed(() => enrollmentsLoading.value)

const detailOpen = ref(false)
const detailLoading = ref(false)

const enrollConfirmOpen = ref(false)
const pendingEnrollCourseId = ref(null)
const pendingEnrollTitle = ref('')
const confirmEnrolling = ref(false)

const detailCourse = computed(() => currentCourse.value)
const detailTitle = computed(() => detailCourse.value?.title || 'Course')
const detailSessions = computed(() => detailCourse.value?.sessions || [])

const detailEnrolling = computed(
  () => enrollingCourseId.value === detailCourse.value?.id && (enrolling.value || confirmEnrolling.value)
)

const enrollConfirmMessage = computed(() => {
  const name = pendingEnrollTitle.value || 'this course'
  return `You are about to enroll in "${name}". Continue?`
})

const isEnrolled = (courseId) => enrollments.value.some((item) => item.courseId === courseId)

const openDetail = async (course) => {
  detailOpen.value = true
  detailLoading.value = true
  try {
    await fetchCourseById(course.id)
  } finally {
    detailLoading.value = false
  }
}

const closeDetail = () => {
  detailOpen.value = false
}

const openEnrollConfirm = (course) => {
  if (!course?.id) return
  pendingEnrollCourseId.value = course.id
  pendingEnrollTitle.value = course.title || ''
  enrollConfirmOpen.value = true
}

const closeEnrollConfirm = () => {
  enrollConfirmOpen.value = false
  pendingEnrollCourseId.value = null
  pendingEnrollTitle.value = ''
}

const confirmEnroll = async () => {
  const courseId = pendingEnrollCourseId.value
  if (!courseId) return
  confirmEnrolling.value = true
  enrollingCourseId.value = courseId
  try {
    await enroll(courseId)
    closeEnrollConfirm()
    if (detailOpen.value && detailCourse.value?.id === courseId) {
      await fetchMyEnrollments()
    }
  } finally {
    enrollingCourseId.value = null
    confirmEnrolling.value = false
  }
}

onMounted(async () => {
  await Promise.all([fetchPublishedCourses(), fetchMyEnrollments()])
  initialLoaded.value = true
  const enrollId = route.query.enroll
  if (enrollId && typeof enrollId === 'string') {
    const match = courses.value.find((c) => c.id === enrollId)
    router.replace({ path: '/student/courses', query: {} })
    if (match && !isEnrolled(match.id)) {
      openEnrollConfirm(match)
    }
  }
})
</script>
