<template>
  <form class="space-y-4 rounded-2xl border border-blue-100 bg-white p-6" @submit.prevent="$emit('submit')">
    <AppInput v-model="form.title" label="Title" :error="errors.title" />
    <div>
      <label class="mb-1 block text-sm font-medium text-slate-700">Description</label>
      <textarea
        v-model="form.description"
        class="min-h-32 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
      />
      <p v-if="errors.description" class="mt-1 text-xs text-red-600">{{ errors.description }}</p>
    </div>
    <AppInput v-model="form.price" label="Price" type="number" :error="errors.price" />
    <div class="flex justify-end">
      <AppButton type="submit" :loading="loading">Save Course</AppButton>
    </div>
  </form>
</template>

<script setup>
import AppInput from '@/components/shared/AppInput.vue'
import AppButton from '@/components/shared/AppButton.vue'

defineProps({
  form: { type: Object, required: true },
  errors: { type: Object, required: true },
  loading: { type: Boolean, default: false }
})

defineEmits(['submit'])
</script>
