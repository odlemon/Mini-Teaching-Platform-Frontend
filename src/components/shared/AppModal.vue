<template>
  <div v-if="open" class="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-md">
    <div class="w-full max-w-2xl overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-2xl">
      <div class="flex items-center justify-between border-b border-blue-100 bg-blue-50/60 px-5 py-4">
        <h3 class="text-lg font-semibold text-slate-900">{{ title }}</h3>
        <button
          class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
          aria-label="Close modal"
          @click="$emit('close')"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </div>
      <div class="max-h-[70vh] overflow-y-auto p-5">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, default: '' }
})

defineEmits(['close'])
</script>
