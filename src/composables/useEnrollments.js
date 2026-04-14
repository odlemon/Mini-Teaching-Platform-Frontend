import { computed, ref } from 'vue'
import { createPreviewEnrollment, isPreviewMode, previewEnrollments } from '@/utils/preview'
import { fillMissingInstructorNames } from '@/utils/enrichCourseInstructors'
import { normalizeEnrollment, unwrapData } from '@/utils/normalizers'

export function createUseEnrollments(enrollmentService, courseService, enrollmentsStore, toast) {
  return function useEnrollments() {
    const loading = ref(false)
    const error = ref(null)

    const fetchMyEnrollments = async () => {
      loading.value = true
      error.value = null
      try {
        if (isPreviewMode) {
          enrollmentsStore.setEnrollments(previewEnrollments.map(normalizeEnrollment))
          return
        }
        const response = await enrollmentService.listMine()
        const data = unwrapData(response)
        const rows = (data || []).map(normalizeEnrollment)
        const courses = rows.map((row) => row.course).filter(Boolean)
        const filled = await fillMissingInstructorNames(courseService, courses)
        const byId = new Map(filled.map((c) => [c.id, c]))
        const merged = rows.map((row) => ({
          ...row,
          course: row.course?.id ? byId.get(row.course.id) || row.course : row.course
        }))
        enrollmentsStore.setEnrollments(merged)
      } catch (e) {
        error.value = e.message
        toast.show(e.message)
      } finally {
        loading.value = false
      }
    }

    const enroll = async (courseId) => {
      loading.value = true
      error.value = null
      try {
        if (isPreviewMode) {
          const enrollment = createPreviewEnrollment(courseId)
          if (enrollment) {
            enrollmentsStore.addEnrollment(normalizeEnrollment(enrollment))
          }
          return
        }
        await enrollmentService.enroll(courseId)
        await fetchMyEnrollments()
        toast.show('Enrollment successful', 'success')
      } catch (e) {
        error.value = e.message
        toast.show(e.message)
      } finally {
        loading.value = false
      }
    }

    return {
      loading,
      error,
      enrollments: computed(() => enrollmentsStore.enrollments),
      fetchMyEnrollments,
      enroll
    }
  }
}
