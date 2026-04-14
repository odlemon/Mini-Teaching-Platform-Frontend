import StudentLayout from '@/layouts/StudentLayout.vue'
import CourseCatalogPage from '@/pages/student/CourseCatalogPage.vue'
import MyCoursesPage from '@/pages/student/MyCoursesPage.vue'
import ProfilePage from '@/pages/shared/ProfilePage.vue'

export const studentRoutes = {
  path: '/student',
  component: StudentLayout,
  meta: { requiresAuth: true, type: 'student' },
  children: [
    { path: 'courses', name: 'student-courses', meta: { title: 'Catalog' }, component: CourseCatalogPage },
    { path: 'my-courses', name: 'student-my-courses', meta: { title: 'My courses' }, component: MyCoursesPage },
    { path: 'profile', name: 'student-profile', meta: { title: 'Profile' }, component: ProfilePage }
  ]
}
