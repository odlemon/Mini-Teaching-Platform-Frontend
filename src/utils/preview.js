export const isPreviewMode = import.meta.env.VITE_PREVIEW_MODE === 'true'

const baseSessions = [
  { id: 's1', scheduledAt: '2026-04-15T10:00:00.000Z', durationMins: 60, status: 'scheduled' },
  { id: 's2', scheduledAt: '2026-04-10T10:00:00.000Z', durationMins: 60, status: 'completed' }
]

export const previewCourses = [
  {
    id: 'c1',
    title: 'Vue Foundations',
    description: 'Build robust interfaces with reusable Vue components.',
    instructorId: 'ins_1',
    instructorName: 'Ava Chen',
    price: 89,
    status: 'published',
    createdAt: '2026-04-01T12:00:00.000Z',
    sessions: baseSessions.map((session) => ({ ...session, courseTitle: 'Vue Foundations', courseId: 'c1' }))
  },
  {
    id: 'c2',
    title: 'State Management with Pinia',
    description: 'Model scalable state and action flow for enterprise apps.',
    instructorId: 'ins_2',
    instructorName: 'Leo Martin',
    price: 119,
    status: 'published',
    createdAt: '2026-04-02T12:00:00.000Z',
    sessions: [
      { id: 's3', courseId: 'c2', courseTitle: 'State Management with Pinia', scheduledAt: '2026-04-20T14:00:00.000Z', durationMins: 75, status: 'scheduled' },
      { id: 's4', courseId: 'c2', courseTitle: 'State Management with Pinia', scheduledAt: '2026-04-09T14:00:00.000Z', durationMins: 75, status: 'completed' }
    ]
  },
  {
    id: 'c3',
    title: 'Enterprise Frontend Patterns',
    description: 'Compose layered architectures with factories and route guards.',
    instructorId: 'ins_1',
    instructorName: 'Ava Chen',
    price: 149,
    status: 'draft',
    createdAt: '2026-04-03T12:00:00.000Z',
    sessions: []
  }
]

export const previewEnrollments = [
  {
    id: 'e1',
    studentId: 'stu_1',
    courseId: 'c1',
    enrolledAt: '2026-04-05T12:00:00.000Z',
    course: previewCourses[0],
    sessions: previewCourses[0].sessions
  }
]

export const previewSessions = previewCourses.flatMap((course) =>
  (course.sessions || []).map((session) => ({
    ...session,
    courseTitle: course.title,
    courseId: course.id,
    instructorId: course.instructorId
  }))
)

export const previewPayoutRequests = [
  {
    id: 'p1',
    instructorId: 'ins_1',
    instructorName: 'Ava Chen',
    amount: 540,
    status: 'pending',
    requestedAt: '2026-04-12T11:30:00.000Z',
    resolvedAt: null
  },
  {
    id: 'p2',
    instructorId: 'ins_2',
    instructorName: 'Leo Martin',
    amount: 720,
    status: 'approved',
    requestedAt: '2026-04-08T10:00:00.000Z',
    resolvedAt: '2026-04-09T10:00:00.000Z'
  }
]

export const previewBalance = 540

export function getPreviewCourseById(id) {
  return previewCourses.find((course) => String(course.id) === String(id)) || null
}

export function createPreviewEnrollment(courseId) {
  const course = getPreviewCourseById(courseId)
  if (!course) return null
  return {
    id: `e_${Date.now()}`,
    studentId: 'stu_preview',
    courseId: course.id,
    enrolledAt: new Date().toISOString(),
    course,
    sessions: course.sessions || []
  }
}
