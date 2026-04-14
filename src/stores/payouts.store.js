import { ref } from 'vue'
import { defineStore } from 'pinia'

export const usePayoutsStore = defineStore('payouts', () => {
  const balance = ref(0)
  const requests = ref([])

  function setBalance(amount) {
    balance.value = amount
  }

  function setRequests(list) {
    requests.value = list
  }

  function addRequest(request) {
    requests.value = [request, ...requests.value]
  }

  function updateRequest(request) {
    const hasRequest = requests.value.some((item) => item.id === request.id)
    if (hasRequest) {
      requests.value = requests.value.map((item) => (item.id === request.id ? request : item))
    } else {
      requests.value = [request, ...requests.value]
    }
  }

  return {
    balance,
    requests,
    setBalance,
    setRequests,
    addRequest,
    updateRequest
  }
})
