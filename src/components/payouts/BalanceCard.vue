<template>
  <div class="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
    <p class="text-sm text-slate-500">Current Balance</p>
    <p class="mt-2 text-3xl font-semibold">{{ formatMoney(amount) }}</p>
  </div>
</template>

<script setup>
import { formatMoney } from '@/utils/formatters'

defineProps({
  amount: { type: Number, default: 0 }
})
</script>
