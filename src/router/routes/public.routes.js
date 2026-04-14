import PublicLayout from '@/layouts/PublicLayout.vue'
import AuthLayout from '@/layouts/AuthLayout.vue'
import LandingPage from '@/pages/public/LandingPage.vue'
import LoginPage from '@/pages/auth/LoginPage.vue'
import RegisterPage from '@/pages/auth/RegisterPage.vue'

export const publicRoutes = {
  path: '/',
  component: PublicLayout,
  children: [
    { path: '', name: 'landing', component: LandingPage },
    {
      path: 'login',
      meta: { guestOnly: true },
      component: AuthLayout,
      children: [{ path: '', name: 'login', meta: { title: 'Sign in' }, component: LoginPage }]
    },
    {
      path: 'register',
      meta: { guestOnly: true },
      component: AuthLayout,
      children: [{ path: '', name: 'register', meta: { title: 'Register' }, component: RegisterPage }]
    }
  ]
}
