import { normalizeCourse, unwrapData } from '@/utils/normalizers'

export async function fillMissingInstructorNames(courseService, courses) {
  if (!courses?.length) return courses || []
  const idsNeedingDetail = [
    ...new Set(
      courses.filter((c) => c?.id && !(c.instructorName && String(c.instructorName).trim())).map((c) => c.id)
    )
  ]
  const resolved = new Map()
  await Promise.all(
    idsNeedingDetail.map(async (id) => {
      try {
        const response = await courseService.getById(id)
        const detail = normalizeCourse(unwrapData(response))
        const name = detail.instructorName?.trim()
        if (name) resolved.set(id, name)
      } catch (_) {}
    })
  )
  return courses.map((course) => {
    if (!course?.id) return course
    const name = resolved.get(course.id)
    if (name) return { ...course, instructorName: name }
    return course
  })
}
