<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-blue-100 bg-white text-blue-700 shadow-sm transition hover:bg-blue-50 disabled:opacity-50"
    :title="label"
    :aria-label="label"
  >
    <span v-if="loading" class="h-4 w-4 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
    <svg v-else-if="name === 'view'" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
    <svg v-else-if="name === 'edit'" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M12 20h9" />
      <path d="m16.5 3.5 4 4L7 21H3v-4L16.5 3.5Z" />
    </svg>
    <svg v-else-if="name === 'publish'" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M12 3v14" />
      <path d="m7 8 5-5 5 5" />
      <path d="M5 21h14" />
    </svg>
    <svg v-else-if="name === 'complete'" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="m20 6-11 11-5-5" />
    </svg>
    <svg v-else-if="name === 'enroll'" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  </button>
</template>

<script setup>
defineProps({
  name: { type: String, required: true },
  label: { type: String, default: '' },
  loading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  type: { type: String, default: 'button' }
})
</script>
