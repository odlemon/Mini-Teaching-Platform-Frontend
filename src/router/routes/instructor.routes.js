import InstructorLayout from '@/layouts/InstructorLayout.vue'
import MyCourseListPage from '@/pages/instructor/MyCourseListPage.vue'
import SessionListPage from '@/pages/instructor/SessionListPage.vue'
import PayoutPage from '@/pages/instructor/PayoutPage.vue'
import ProfilePage from '@/pages/shared/ProfilePage.vue'

export const instructorRoutes = {
  path: '/instructor',
  component: InstructorLayout,
  meta: { requiresAuth: true, type: 'instructor' },
  children: [
    { path: 'courses', name: 'instructor-courses', meta: { title: 'Courses' }, component: MyCourseListPage },
    { path: 'courses/new', name: 'instructor-course-new', redirect: '/instructor/courses' },
    { path: 'courses/:id/edit', name: 'instructor-course-edit', redirect: '/instructor/courses' },
    { path: 'sessions', name: 'instructor-sessions', meta: { title: 'Sessions' }, component: SessionListPage },
    { path: 'payouts', name: 'instructor-payouts', meta: { title: 'Payouts' }, component: PayoutPage },
    { path: 'profile', name: 'instructor-profile', meta: { title: 'Profile' }, component: ProfilePage }
  ]
}
