<template>
  <section class="space-y-4">
    <div class="flex items-center justify-between">
      <h2 class="text-2xl font-semibold text-slate-900">My Courses</h2>
      <AppButton @click="openCreateModal">Create Course</AppButton>
    </div>

    <AppTableSkeleton v-if="!initialLoaded" :columns="5" :rows="5" />

    <AppTable v-else>
      <thead class="bg-blue-50/70 text-slate-600">
        <tr>
          <th class="px-4 py-3 text-left font-semibold">Title</th>
          <th class="px-4 py-3 text-left font-semibold">Price</th>
          <th class="px-4 py-3 text-left font-semibold">Status</th>
          <th class="px-4 py-3 text-left font-semibold">Created</th>
          <th class="px-4 py-3 text-left font-semibold">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="course in courses" :key="course.id" class="border-t border-blue-100 hover:bg-blue-50/30">
          <td class="px-4 py-3">
            <p class="font-medium text-slate-900">{{ course.title }}</p>
            <p class="text-xs text-slate-500 line-clamp-1">{{ course.description }}</p>
          </td>
          <td class="px-4 py-3">{{ formatMoney(course.price) }}</td>
          <td class="px-4 py-3"><CourseStatusBadge :status="course.status" /></td>
          <td class="px-4 py-3">{{ formatDateTime(course.createdAt) }}</td>
          <td class="px-4 py-3">
            <div class="flex flex-wrap gap-2">
              <AppIconButton name="edit" label="Edit Course" @click="openEditModal(course)" />
              <AppIconButton
                name="publish"
                :label="course.status === 'published' ? 'Move to Draft' : 'Publish Course'"
                @click="openPublishConfirm(course)"
              />
            </div>
          </td>
        </tr>
      </tbody>
    </AppTable>

    <AppModal :open="modalOpen" :title="modalTitle" @close="closeModal">
      <CourseForm :form="form" :errors="errors" :loading="loading" @submit="submitCourse" />
    </AppModal>

    <AppConfirmDialog
      :open="publishConfirmOpen"
      :title="publishConfirmTitle"
      :message="publishConfirmMessage"
      :confirm-text="publishConfirmAction"
      :variant="publishConfirmVariant"
      :loading="publishConfirmLoading"
      @confirm="confirmPublish"
      @close="closePublishConfirm"
    />
  </section>
</template>

<script setup>
import { computed, inject, onMounted, reactive, ref } from 'vue'
import * as yup from 'yup'
import AppButton from '@/components/shared/AppButton.vue'
import AppIconButton from '@/components/shared/AppIconButton.vue'
import AppTableSkeleton from '@/components/shared/AppTableSkeleton.vue'
import AppModal from '@/components/shared/AppModal.vue'
import AppConfirmDialog from '@/components/shared/AppConfirmDialog.vue'
import AppTable from '@/components/shared/AppTable.vue'
import CourseForm from '@/components/courses/CourseForm.vue'
import CourseStatusBadge from '@/components/courses/CourseStatusBadge.vue'
import { formatDateTime, formatMoney } from '@/utils/formatters'

const composables = inject('composables')
const { courses, loading, fetchMyCourses, saveCourse, togglePublish } = composables.useCourses()

const initialLoaded = ref(false)
const modalOpen = ref(false)
const editingCourseId = ref(null)

const publishConfirmOpen = ref(false)
const publishConfirmLoading = ref(false)
const pendingPublishCourse = ref(null)

const form = reactive({
  title: '',
  description: '',
  price: ''
})

const errors = reactive({
  title: '',
  description: '',
  price: ''
})

const modalTitle = computed(() => (editingCourseId.value ? 'Edit Course' : 'Create Course'))

const publishConfirmTitle = computed(() =>
  pendingPublishCourse.value?.status === 'published' ? 'Revert to draft?' : 'Publish course?'
)

const publishConfirmMessage = computed(() => {
  const course = pendingPublishCourse.value
  if (!course) return ''
  if (course.status === 'published') {
    return `"${course.title}" will be hidden from the public catalog until you publish again.`
  }
  return `"${course.title}" will become visible to students in the catalog.`
})

const publishConfirmAction = computed(() =>
  pendingPublishCourse.value?.status === 'published' ? 'Move to draft' : 'Publish'
)

const publishConfirmVariant = computed(() =>
  pendingPublishCourse.value?.status === 'published' ? 'danger' : 'primary'
)

const schema = yup.object({
  title: yup.string().required(),
  description: yup.string().required(),
  price: yup.number().min(0).required()
})

const resetErrors = () => {
  errors.title = ''
  errors.description = ''
  errors.price = ''
}

const resetForm = () => {
  form.title = ''
  form.description = ''
  form.price = ''
}

const collectErrors = (validationError) => {
  resetErrors()
  validationError.inner.forEach((item) => {
    if (item.path) {
      errors[item.path] = item.message
    }
  })
}

const openCreateModal = () => {
  editingCourseId.value = null
  resetForm()
  resetErrors()
  modalOpen.value = true
}

const openEditModal = (course) => {
  editingCourseId.value = course.id
  form.title = course.title || ''
  form.description = course.description || ''
  form.price = course.price || ''
  resetErrors()
  modalOpen.value = true
}

const closeModal = () => {
  modalOpen.value = false
  editingCourseId.value = null
  resetErrors()
}

const submitCourse = async () => {
  try {
    resetErrors()
    await schema.validate(form, { abortEarly: false })
    await saveCourse(editingCourseId.value, {
      title: form.title,
      description: form.description,
      price: Number(form.price)
    })
    closeModal()
    await fetchMyCourses()
  } catch (e) {
    if (e.name === 'ValidationError') {
      collectErrors(e)
    }
  }
}

const openPublishConfirm = (course) => {
  pendingPublishCourse.value = course
  publishConfirmOpen.value = true
}

const closePublishConfirm = () => {
  publishConfirmOpen.value = false
  pendingPublishCourse.value = null
}

const confirmPublish = async () => {
  const course = pendingPublishCourse.value
  if (!course) return
  publishConfirmLoading.value = true
  try {
    await togglePublish(course)
    await fetchMyCourses()
    closePublishConfirm()
  } finally {
    publishConfirmLoading.value = false
  }
}

onMounted(async () => {
  await fetchMyCourses()
  initialLoaded.value = true
})
</script>
