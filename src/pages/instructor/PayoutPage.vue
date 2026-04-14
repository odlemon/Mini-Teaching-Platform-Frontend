<template>
  <section class="space-y-6">
    <h2 class="text-2xl font-semibold">Payouts</h2>

    <template v-if="!initialLoaded">
      <div class="h-28 animate-pulse rounded-2xl border border-blue-100 bg-slate-100/80" />
      <div class="h-28 animate-pulse rounded-2xl border border-blue-100 bg-slate-100/80" />
      <AppTableSkeleton :columns="3" :rows="4" />
    </template>

    <template v-else>
      <BalanceCard :amount="balance" />
      <PayoutRequestCard :disabled="balance <= 0" :loading="payoutActionLoading" @request="openPayoutConfirm" />
      <PayoutRequestTable :requests="requests" />
    </template>

    <AppConfirmDialog
      :open="payoutConfirmOpen"
      title="Request payout"
      message="Submit a payout request for your current available balance? This action may be reviewed by operations before funds are released."
      confirm-text="Submit request"
      :loading="payoutConfirmLoading"
      @confirm="confirmPayout"
      @close="closePayoutConfirm"
    />
  </section>
</template>

<script setup>
import { inject, onMounted, onUnmounted, ref } from 'vue'
import AppTableSkeleton from '@/components/shared/AppTableSkeleton.vue'
import AppConfirmDialog from '@/components/shared/AppConfirmDialog.vue'
import BalanceCard from '@/components/payouts/BalanceCard.vue'
import PayoutRequestCard from '@/components/payouts/PayoutRequestCard.vue'
import PayoutRequestTable from '@/components/payouts/PayoutRequestTable.vue'

const composables = inject('composables')
const { balance, requests, fetchBalance, fetchInstructorRequests, requestPayout } = composables.usePayouts()

let refreshTimer = null
let refreshInFlight = false
const initialLoaded = ref(false)
const payoutConfirmOpen = ref(false)
const payoutConfirmLoading = ref(false)
const payoutActionLoading = ref(false)

const openPayoutConfirm = () => {
  payoutConfirmOpen.value = true
}

const closePayoutConfirm = () => {
  payoutConfirmOpen.value = false
}

const confirmPayout = async () => {
  payoutConfirmLoading.value = true
  payoutActionLoading.value = true
  try {
    await requestPayout()
    closePayoutConfirm()
  } finally {
    payoutConfirmLoading.value = false
    payoutActionLoading.value = false
  }
}

onMounted(async () => {
  await Promise.all([fetchBalance(), fetchInstructorRequests()])
  initialLoaded.value = true
  refreshTimer = setInterval(async () => {
    if (refreshInFlight) return
    refreshInFlight = true
    try {
      await Promise.all([fetchBalance(), fetchInstructorRequests()])
    } finally {
      refreshInFlight = false
    }
  }, 15000)
})

onUnmounted(() => {
  if (refreshTimer) {
    clearInterval(refreshTimer)
  }
})
</script>
