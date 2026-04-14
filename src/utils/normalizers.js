export function unwrapData(response) {
  const payload = response?.data
  if (!payload || payload.success !== true) {
    throw new Error(payload?.error?.message || 'Unexpected API response')
  }
  return payload.data
}

function pickInstructorName(course) {
  if (!course || typeof course !== 'object') return ''
  const top =
    course.instructorName ||
    course.instructor_name ||
    course.instructorEmail ||
    course.instructor_email ||
    course.teacherName ||
    course.teacher_name
  if (typeof top === 'string' && top.trim()) return top.trim()
  const ref = course.instructor
  if (typeof ref === 'string' && ref.trim()) return ref.trim()
  if (ref && typeof ref === 'object') {
    const nested = ref.name || ref.fullName || ref.displayName || ref.email
    if (typeof nested === 'string' && nested.trim()) return nested.trim()
  }
  const userRef = course.user
  if (userRef && typeof userRef === 'object') {
    const u = userRef.name || userRef.fullName || userRef.displayName || userRef.email
    if (typeof u === 'string' && u.trim()) return u.trim()
  }
  const owner = course.owner
  if (owner && typeof owner === 'object') {
    const o = owner.name || owner.email
    if (typeof o === 'string' && o.trim()) return o.trim()
  }
  return ''
}

export function normalizeCourse(course) {
  if (!course || typeof course !== 'object') {
    return course
  }
  const instructorName = pickInstructorName(course) || course.instructorName || undefined
  return {
    ...course,
    instructorName,
    sessions: (course.sessions || []).map(normalizeSession)
  }
}

export function normalizeSession(session) {
  return {
    ...session,
    durationMins: session.durationMins ?? session.durationMinutes ?? 0
  }
}

export function normalizeEnrollment(enrollment) {
  const sessions = (enrollment.sessions || enrollment.course?.sessions || []).map(normalizeSession)
  const course = normalizeCourse({
    ...(enrollment.course || {}),
    sessions
  })
  return {
    ...enrollment,
    sessions,
    course
  }
}

export function normalizePayoutRequest(request) {
  return {
    ...request,
    amount: Number(request.amount || 0)
  }
}
