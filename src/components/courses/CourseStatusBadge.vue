<template>
  <AppBadge :tone="status === 'published' ? 'success' : 'warning'">
    {{ status }}
  </AppBadge>
</template>

<script setup>
import AppBadge from '@/components/shared/AppBadge.vue'

defineProps({
  status: { type: String, default: 'draft' }
})
</script>
