<template>
  <span class="rounded-full px-2 py-1 text-xs font-medium" :class="badgeClass">
    <slot />
  </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  tone: { type: String, default: 'neutral' }
})

const badgeClass = computed(() => {
  if (props.tone === 'success') return 'bg-emerald-100 text-emerald-700'
  if (props.tone === 'warning') return 'bg-amber-100 text-amber-700'
  if (props.tone === 'danger') return 'bg-red-100 text-red-700'
  return 'bg-slate-200 text-slate-700'
})
</script>
