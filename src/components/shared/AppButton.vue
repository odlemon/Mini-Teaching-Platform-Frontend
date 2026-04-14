<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    class="inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
    :class="buttonClass"
  >
    <span v-if="loading" class="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
    <slot />
  </button>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  type: { type: String, default: 'button' },
  disabled: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
  variant: { type: String, default: 'primary' }
})

const buttonClass = computed(() => {
  if (props.variant === 'secondary') {
    return 'bg-white border border-slate-200 text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-50'
  }
  if (props.variant === 'danger') {
    return 'bg-rose-600 text-white shadow-sm hover:bg-rose-500 disabled:opacity-50'
  }
  return 'bg-indigo-600 text-white shadow-sm hover:bg-indigo-500 disabled:opacity-50'
})
</script>
