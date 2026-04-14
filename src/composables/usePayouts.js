import { computed, ref } from 'vue'
import { isPreviewMode, previewBalance, previewPayoutRequests } from '@/utils/preview'
import { normalizePayoutRequest, unwrapData } from '@/utils/normalizers'

export function createUsePayouts(payoutService, payoutsStore, authStore, toast) {
  return function usePayouts() {
    const loading = ref(false)
    const error = ref(null)

    const fetchBalance = async () => {
      loading.value = true
      error.value = null
      try {
        if (isPreviewMode) {
          payoutsStore.setBalance(previewBalance)
          return
        }
        const response = await payoutService.getBalance()
        const data = unwrapData(response)
        payoutsStore.setBalance(Number(data.balance || 0))
      } catch (e) {
        error.value = e.message
        toast.show(e.message)
      } finally {
        loading.value = false
      }
    }

    const fetchInstructorRequests = async () => {
      loading.value = true
      error.value = null
      try {
        if (isPreviewMode) {
          payoutsStore.setRequests(previewPayoutRequests.map(normalizePayoutRequest))
          return
        }
        const response = await payoutService.listInstructorRequests({ instructorId: authStore.user?.id })
        const data = unwrapData(response)
        payoutsStore.setRequests((data || []).map(normalizePayoutRequest))
      } catch (e) {
        error.value = e.message
        toast.show(e.message)
      } finally {
        loading.value = false
      }
    }

    const requestPayout = async () => {
      loading.value = true
      error.value = null
      try {
        if (isPreviewMode) {
          payoutsStore.addRequest(
            normalizePayoutRequest({
              id: `p_${Date.now()}`,
              instructorId: authStore.user?.id || 'ins_1',
              instructorName: 'Ava Chen',
              amount: payoutsStore.balance,
              status: 'pending',
              requestedAt: new Date().toISOString(),
              resolvedAt: null
            })
          )
          payoutsStore.setBalance(0)
          return
        }
        const response = await payoutService.createRequest()
        payoutsStore.addRequest(normalizePayoutRequest(unwrapData(response)))
        await fetchBalance()
        toast.show('Payout request submitted', 'success')
      } catch (e) {
        error.value = e.message
        toast.show(e.message)
      } finally {
        loading.value = false
      }
    }

    return {
      loading,
      error,
      balance: computed(() => payoutsStore.balance),
      requests: computed(() => payoutsStore.requests),
      fetchBalance,
      fetchInstructorRequests,
      requestPayout
    }
  }
}
