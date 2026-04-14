<template>
  <div>
    <section class="relative overflow-hidden border-b border-blue-100/80">
      <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-200/35 via-transparent to-transparent" />
      <div class="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
        <p class="text-center text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">Learn without limits</p>
        <h1 class="mx-auto mt-4 max-w-3xl text-center text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]">
          Discover courses built for real teaching and real progress.
        </h1>
        <p class="mx-auto mt-5 max-w-2xl text-center text-lg text-slate-600 sm:text-xl">
          Browse the catalog below and enroll when you are ready. Everything you need is in each row.
        </p>
      </div>
    </section>

    <section class="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 class="text-2xl font-bold text-slate-900 sm:text-3xl">Explore courses</h2>
          <p class="mt-2 max-w-xl text-slate-600">Published courses you can join in a single tap.</p>
        </div>
        <label class="w-full sm:max-w-sm">
          <span class="sr-only">Search courses</span>
          <input
            v-model="searchQuery"
            type="search"
            placeholder="Search by title or description"
            class="w-full rounded-2xl border border-blue-100 bg-white px-4 py-3 text-sm shadow-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
          >
        </label>
      </div>

      <div v-if="!initialLoaded" class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="n in 6" :key="n" class="h-48 animate-pulse rounded-3xl border border-blue-100 bg-slate-100/90" />
      </div>

      <div v-else-if="filteredCourses.length === 0" class="mt-12 rounded-3xl border border-dashed border-blue-200 bg-white/60 px-6 py-16 text-center">
        <p class="text-lg font-semibold text-slate-800">No courses match your search</p>
        <p class="mt-2 text-sm text-slate-500">Try another keyword or clear the search box.</p>
      </div>

      <div v-else class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="course in filteredCourses"
          :key="course.id"
          class="flex flex-col rounded-3xl border border-blue-100 bg-white p-6 shadow-sm transition hover:border-indigo-200 hover:shadow-md"
        >
          <div class="flex items-start justify-between gap-2">
            <h3 class="text-lg font-bold leading-snug text-slate-900">{{ course.title }}</h3>
            <span class="shrink-0 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">
              {{ formatMoney(course.price) }}
            </span>
          </div>
          <p class="mt-3 line-clamp-5 flex-1 text-sm leading-relaxed text-slate-600">{{ course.description }}</p>
          <p class="mt-4 text-xs font-medium text-slate-500">
            <span class="text-slate-600">Instructor</span>
            · {{ formatInstructorName(course, user?.id) }}
          </p>
          <button
            type="button"
            class="mt-5 w-full rounded-2xl py-3 text-sm font-semibold text-white shadow-sm transition"
            :class="enrollButtonClass(course)"
            @click="handleEnroll(course)"
          >
            {{ enrollButtonLabel(course) }}
          </button>
        </article>
      </div>
    </section>

    <footer class="border-t border-blue-100/80 bg-gradient-to-b from-white to-blue-50/50">
      <div class="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div class="flex flex-col items-center justify-center gap-3 text-center">
          <div class="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-600 text-sm font-bold text-white shadow-md shadow-indigo-600/20">
            E
          </div>
          <p class="text-base font-semibold text-slate-900">EduPlatform</p>
          <p class="max-w-md text-sm leading-relaxed text-slate-500">Teaching and learning, simplified.</p>
          <p class="text-xs text-slate-400">© {{ year }} EduPlatform</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed, inject, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { formatInstructorName, formatMoney } from '@/utils/formatters'

const composables = inject('composables')
const { courses, fetchPublishedCourses } = composables.useCourses()
const { enrollments, fetchMyEnrollments } = composables.useEnrollments()
const { isAuthenticated, user } = composables.useAuth()

const router = useRouter()

const initialLoaded = ref(false)
const searchQuery = ref('')
const year = new Date().getFullYear()

const isStudent = computed(() => user.value?.type === 'student')
const isInstructor = computed(() => user.value?.type === 'instructor')

const publishedCourses = computed(() => courses.value.filter((course) => course.status === 'published'))

const filteredCourses = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  const list = publishedCourses.value
  if (!q) return list
  return list.filter(
    (c) =>
      (c.title || '').toLowerCase().includes(q) ||
      (c.description || '').toLowerCase().includes(q) ||
      (c.instructorName || '').toLowerCase().includes(q)
  )
})

const isEnrolled = (courseId) => enrollments.value.some((item) => item.courseId === courseId)

const enrollButtonLabel = (course) => {
  if (isAuthenticated.value && isStudent.value && isEnrolled(course.id)) return 'View in My courses'
  if (isAuthenticated.value && isInstructor.value) return 'Instructor dashboard'
  return 'Enroll'
}

const enrollButtonClass = (course) => {
  if (isAuthenticated.value && isInstructor.value) {
    return 'bg-slate-700 hover:bg-slate-600'
  }
  if (isAuthenticated.value && isStudent.value && isEnrolled(course.id)) {
    return 'bg-indigo-600 hover:bg-indigo-500'
  }
  return 'bg-indigo-600 hover:bg-indigo-500'
}

const handleEnroll = (course) => {
  if (!course?.id) return
  if (!isAuthenticated.value) {
    const next = encodeURIComponent(`/student/courses?enroll=${course.id}`)
    router.push(`/login?redirect=${next}`)
    return
  }
  if (isInstructor.value) {
    router.push('/instructor/courses')
    return
  }
  if (isStudent.value) {
    if (isEnrolled(course.id)) {
      router.push('/student/my-courses')
      return
    }
    router.push(`/student/courses?enroll=${course.id}`)
  }
}

onMounted(async () => {
  const tasks = [fetchPublishedCourses()]
  if (isAuthenticated.value) {
    tasks.push(fetchMyEnrollments())
  }
  await Promise.all(tasks)
  initialLoaded.value = true
})
</script>
