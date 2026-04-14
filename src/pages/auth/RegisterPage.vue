<template>
  <div class="mx-auto max-w-5xl space-y-6">
    <div class="space-y-1">
      <p class="text-xs font-semibold uppercase tracking-wide text-indigo-600">New account</p>
      <h2 class="text-3xl font-bold text-slate-900">Create your EduPlatform profile</h2>
      <p class="text-sm text-slate-500">Choose your role to enter the correct dashboard immediately.</p>
    </div>
    <form class="space-y-4" @submit.prevent="onSubmit">
      <div class="grid gap-4 sm:grid-cols-2">
        <AppInput v-model="firstName" type="text" label="First name" placeholder="Alex" :error="errors.firstName" />
        <AppInput v-model="lastName" type="text" label="Last name" placeholder="Instructor" :error="errors.lastName" />
      </div>
      <p v-if="previewName" class="rounded-xl border border-indigo-100 bg-indigo-50/60 px-3 py-2 text-sm text-slate-700">
        You will appear as <span class="font-semibold text-slate-900">{{ previewName }}</span>.
      </p>
      <AppInput v-model="email" type="email" label="Email" placeholder="name@company.com" :error="errors.email" />
      <AppInput
        v-model="password"
        type="password"
        label="Password"
        placeholder="At least 6 characters"
        :error="errors.password"
        :show-password-toggle="true"
      />
      <AppInput
        v-model="confirmPassword"
        type="password"
        label="Confirm Password"
        placeholder="Re-enter password"
        :error="errors.confirmPassword"
        :show-password-toggle="true"
      />
      <div class="rounded-xl border border-slate-200 bg-slate-50 p-3">
        <div class="mb-2 flex items-center justify-between text-xs">
          <span class="font-semibold text-slate-600">Password Strength</span>
          <span
            class="font-semibold"
            :class="strengthLabel === 'Strong' ? 'text-emerald-600' : strengthLabel === 'Medium' ? 'text-amber-600' : 'text-rose-600'"
          >
            {{ strengthLabel }}
          </span>
        </div>
        <div class="mb-3 h-2 rounded-full bg-slate-200">
          <div
            class="h-2 rounded-full transition-all"
            :class="strengthLabel === 'Strong' ? 'bg-emerald-500' : strengthLabel === 'Medium' ? 'bg-amber-500' : 'bg-rose-500'"
            :style="{ width: `${(strengthScore / 5) * 100}%` }"
          />
        </div>
        <ul class="grid gap-1 text-xs text-slate-600 md:grid-cols-2">
          <li :class="passwordRules.length ? 'text-emerald-600' : 'text-slate-500'">At least 6 characters</li>
          <li :class="passwordRules.lower ? 'text-emerald-600' : 'text-slate-500'">One lowercase letter</li>
          <li :class="passwordRules.upper ? 'text-emerald-600' : 'text-slate-500'">One uppercase letter</li>
          <li :class="passwordRules.number ? 'text-emerald-600' : 'text-slate-500'">One number</li>
          <li :class="passwordRules.symbol ? 'text-emerald-600' : 'text-slate-500'">One symbol</li>
        </ul>
      </div>
      <div>
        <label class="mb-1.5 block text-sm font-semibold text-slate-700">Account Type</label>
        <select
          v-model="type"
          class="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
        >
          <option value="student">Student</option>
          <option value="instructor">Instructor</option>
        </select>
        <p v-if="errors.type" class="mt-1.5 text-xs font-medium text-rose-600">{{ errors.type }}</p>
      </div>
      <p class="text-xs text-slate-500">
        <template v-if="type === 'instructor'">This is how your name appears on certificates and to students.</template>
        <template v-else>How we will greet you in the app.</template>
      </p>
      <AppButton type="submit" :loading="loading" class="w-full">Create Account</AppButton>
    </form>
    <p class="text-sm text-slate-600">Already registered? <RouterLink to="/login" class="font-semibold text-indigo-600">Sign in</RouterLink></p>
  </div>
</template>

<script setup>
import { computed, inject } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useForm } from 'vee-validate'
import * as yup from 'yup'
import AppButton from '@/components/shared/AppButton.vue'
import AppInput from '@/components/shared/AppInput.vue'
import { resolvePostAuthRedirect } from '@/utils/redirects'
import { joinDisplayName } from '@/utils/userDisplay'

const router = useRouter()
const route = useRoute()
const composables = inject('composables')
const { submitRegister, loading } = composables.useAuth()

const nameRule = yup
  .string()
  .trim()
  .required('This field is required')
  .min(1, 'Required')
  .max(80, 'Maximum 80 characters')

const schema = yup.object({
  firstName: nameRule,
  lastName: nameRule,
  email: yup.string().trim().email('Enter a valid email address').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords do not match')
    .required('Confirm password is required'),
  type: yup.string().oneOf(['student', 'instructor']).required('Account type is required')
})

const { errors, defineField, handleSubmit } = useForm({
  validationSchema: schema,
  initialValues: {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    type: 'student'
  }
})

const [firstName] = defineField('firstName')
const [lastName] = defineField('lastName')
const [email] = defineField('email')
const [password] = defineField('password')
const [confirmPassword] = defineField('confirmPassword')
const [type] = defineField('type')

const previewName = computed(() => {
  const j = joinDisplayName(firstName.value, lastName.value)
  return j || ''
})

const passwordRules = computed(() => ({
  length: (password.value || '').length >= 6,
  lower: /[a-z]/.test(password.value || ''),
  upper: /[A-Z]/.test(password.value || ''),
  number: /[0-9]/.test(password.value || ''),
  symbol: /[^A-Za-z0-9]/.test(password.value || '')
}))

const strengthScore = computed(() => Object.values(passwordRules.value).filter(Boolean).length)
const strengthLabel = computed(() => {
  if (strengthScore.value <= 2) return 'Weak'
  if (strengthScore.value <= 4) return 'Medium'
  return 'Strong'
})

const onSubmit = handleSubmit(async (values) => {
  const { confirmPassword: _c, ...payload } = values
  const user = await submitRegister(payload)
  router.push(resolvePostAuthRedirect(route.query, user.type))
})
</script>
