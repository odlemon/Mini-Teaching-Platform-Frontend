<template>
  <div
    v-if="open"
    class="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
    @click.self="onCancel"
  >
    <div class="w-full max-w-md rounded-2xl border border-blue-100 bg-white p-6 shadow-xl">
      <h3 class="text-lg font-semibold text-slate-900">{{ title }}</h3>
      <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ message }}</p>
      <div class="mt-6 flex flex-wrap justify-end gap-2">
        <AppButton variant="secondary" :disabled="loading" @click="onCancel">{{ cancelText }}</AppButton>
        <AppButton :variant="variant === 'danger' ? 'danger' : 'primary'" :loading="loading" @click="$emit('confirm')">
          {{ confirmText }}
        </AppButton>
      </div>
    </div>
  </div>
</template>

<script setup>
import AppButton from '@/components/shared/AppButton.vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, default: '' },
  message: { type: String, default: '' },
  confirmText: { type: String, default: 'Confirm' },
  cancelText: { type: String, default: 'Cancel' },
  variant: { type: String, default: 'primary' },
  loading: { type: Boolean, default: false }
})

const emit = defineEmits(['confirm', 'cancel', 'close'])

const onCancel = () => {
  emit('cancel')
  emit('close')
}
</script>
