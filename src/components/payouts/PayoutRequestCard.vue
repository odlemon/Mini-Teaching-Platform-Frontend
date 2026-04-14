<template>
  <div class="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
    <h3 class="mb-2 text-lg font-semibold">Request Payout</h3>
    <p class="mb-4 text-sm text-slate-600">Submit a payout request for your available balance.</p>
    <AppButton :disabled="disabled || loading" :loading="loading" @click="$emit('request')">Request Payout</AppButton>
  </div>
</template>

<script setup>
import AppButton from '@/components/shared/AppButton.vue'

defineProps({
  disabled: { type: Boolean, default: false },
  loading: { type: Boolean, default: false }
})

defineEmits(['request'])
</script>
