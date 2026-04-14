<template>
  <div class="mx-auto max-w-5xl space-y-6">
    <div class="space-y-1">
      <p class="text-xs font-semibold uppercase tracking-wide text-indigo-600">Welcome back</p>
      <h2 class="text-3xl font-bold text-slate-900">Sign in to your workspace</h2>
      <p class="text-sm text-slate-500">Use your student or instructor account.</p>
    </div>
    <form class="space-y-4" @submit.prevent="onSubmit">
      <AppInput v-model="email" type="email" label="Email" placeholder="name@company.com" :error="errors.email" />
      <AppInput v-model="password" type="password" label="Password" placeholder="Enter your password" :error="errors.password" :show-password-toggle="true" />
      <AppButton type="submit" :loading="loading" class="w-full">Sign In</AppButton>
    </form>
    <p class="text-sm text-slate-600">No account yet? <RouterLink to="/register" class="font-semibold text-indigo-600">Create one</RouterLink></p>
  </div>
</template>

<script setup>
import { inject } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useForm } from 'vee-validate'
import * as yup from 'yup'
import AppButton from '@/components/shared/AppButton.vue'
import AppInput from '@/components/shared/AppInput.vue'
import { resolvePostAuthRedirect } from '@/utils/redirects'

const router = useRouter()
const route = useRoute()
const composables = inject('composables')
const { submitLogin, loading } = composables.useAuth()

const schema = yup.object({
  email: yup.string().trim().email('Enter a valid email address').required('Email is required'),
  password: yup.string().required('Password is required')
})

const { errors, defineField, handleSubmit } = useForm({
  validationSchema: schema,
  initialValues: {
    email: '',
    password: ''
  }
})

const [email] = defineField('email')
const [password] = defineField('password')

const onSubmit = handleSubmit(async (values) => {
  const user = await submitLogin(values)
  router.push(resolvePostAuthRedirect(route.query, user.type))
})
</script>
