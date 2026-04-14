import { computed, ref } from 'vue'
import { getPreviewCourseById, isPreviewMode, previewCourses } from '@/utils/preview'
import { fillMissingInstructorNames } from '@/utils/enrichCourseInstructors'
import { normalizeCourse, normalizeSession, unwrapData } from '@/utils/normalizers'
import { resolveUserDisplayName } from '@/utils/userDisplay'

export function createUseCourses(courseService, coursesStore, authStore, toast) {
  return function useCourses() {
    const loading = ref(false)
    const error = ref(null)

    const fetchPublishedCourses = async () => {
      loading.value = true
      error.value = null
      try {
        if (isPreviewMode) {
          coursesStore.setCourses(previewCourses.filter((course) => course.status === 'published').map(normalizeCourse))
          return
        }
        const response = await courseService.listPublished()
        const data = unwrapData(response)
        const mapped = (data || []).map(normalizeCourse)
        const withNames = await fillMissingInstructorNames(courseService, mapped)
        coursesStore.setCourses(withNames)
      } catch (e) {
        error.value = e.message
        toast.show(e.message)
      } finally {
        loading.value = false
      }
    }

    const fetchMyCourses = async () => {
      loading.value = true
      error.value = null
      try {
        if (isPreviewMode) {
          coursesStore.setCourses(previewCourses.map(normalizeCourse))
          return
        }
        if (!authStore.user?.id) {
          coursesStore.setCourses([])
          return
        }
        const response = await courseService.listMine()
        const data = unwrapData(response)
        const mapped = (data || []).map(normalizeCourse)
        const withNames = await fillMissingInstructorNames(courseService, mapped)
        const withSelf = withNames.map((c) => {
          if (c.instructorName && String(c.instructorName).trim()) return c
          if (c.instructorId === authStore.user?.id && authStore.user) {
            return { ...c, instructorName: resolveUserDisplayName(authStore.user) }
          }
          return c
        })
        coursesStore.setCourses(withSelf)
      } catch (e) {
        error.value = e.message
        toast.show(e.message)
      } finally {
        loading.value = false
      }
    }

    const fetchCourseById = async (id) => {
      loading.value = true
      error.value = null
      try {
        if (isPreviewMode) {
          coursesStore.setCurrentCourse(normalizeCourse(getPreviewCourseById(id)))
          return
        }
        const response = await courseService.getById(id)
        const data = unwrapData(response)
        coursesStore.setCurrentCourse(normalizeCourse(data))
      } catch (e) {
        error.value = e.message
        toast.show(e.message)
      } finally {
        loading.value = false
      }
    }

    const saveCourse = async (id, payload) => {
      loading.value = true
      error.value = null
      try {
        if (isPreviewMode) {
          const existing = coursesStore.courses.find((item) => item.id === id)
          const draft = normalizeCourse({
            ...payload,
            id: id || `course_${Date.now()}`,
            instructorId: authStore.user?.id || 'u_preview',
            status: id ? existing?.status || 'draft' : 'draft',
            sessions: id ? existing?.sessions || [] : [],
            instructorName: 'Preview Instructor'
          })
          if (id) {
            coursesStore.updateCourse(draft)
          } else {
            coursesStore.addCourse(draft)
          }
          return draft
        }
        const response = id ? await courseService.update(id, payload) : await courseService.create(payload)
        const course = normalizeCourse(unwrapData(response))
        if (id) {
          coursesStore.updateCourse(course)
          toast.show('Course updated', 'success')
        } else {
          coursesStore.addCourse(course)
          toast.show('Course created', 'success')
        }
        return course
      } catch (e) {
        error.value = e.message
        toast.show(e.message)
        throw e
      } finally {
        loading.value = false
      }
    }

    const togglePublish = async (course) => {
      loading.value = true
      error.value = null
      try {
        if (isPreviewMode) {
          coursesStore.updateCourse(
            normalizeCourse({ ...course, status: course.status === 'published' ? 'draft' : 'published' })
          )
          return
        }
        const action = course.status === 'published' ? courseService.unpublish : courseService.publish
        const response = await action(course.id)
        coursesStore.updateCourse(normalizeCourse(unwrapData(response)))
        toast.show(course.status === 'published' ? 'Course reverted to draft' : 'Course published', 'success')
      } catch (e) {
        error.value = e.message
        toast.show(e.message)
      } finally {
        loading.value = false
      }
    }

    const createSession = async (courseId, payload) => {
      loading.value = true
      error.value = null
      try {
        if (isPreviewMode) {
          const session = normalizeSession({
            id: `session_${Date.now()}`,
            ...payload,
            courseId,
            courseTitle: coursesStore.courses.find((item) => item.id === courseId)?.title || 'Course',
            status: 'scheduled'
          })
          const course = coursesStore.courses.find((item) => item.id === courseId)
          if (course) {
            coursesStore.updateCourse(normalizeCourse({ ...course, sessions: [...(course.sessions || []), session] }))
          }
          return session
        }
        const response = await courseService.createSession(courseId, payload)
        const session = normalizeSession(unwrapData(response))
        const course = coursesStore.courses.find((item) => item.id === courseId)
        if (course) {
          coursesStore.updateCourse(normalizeCourse({ ...course, sessions: [...(course.sessions || []), session] }))
        }
        if (coursesStore.currentCourse?.id === courseId) {
          coursesStore.setCurrentCourse(
            normalizeCourse({
              ...coursesStore.currentCourse,
              sessions: [...(coursesStore.currentCourse.sessions || []), session]
            })
          )
        }
        toast.show('Session created', 'success')
        return session
      } catch (e) {
        error.value = e.message
        toast.show(e.message)
        throw e
      } finally {
        loading.value = false
      }
    }

    return {
      loading,
      error,
      courses: computed(() => coursesStore.courses),
      currentCourse: computed(() => coursesStore.currentCourse),
      fetchPublishedCourses,
      fetchMyCourses,
      fetchCourseById,
      saveCourse,
      togglePublish,
      createSession
    }
  }
}
