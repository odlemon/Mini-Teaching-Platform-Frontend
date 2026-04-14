import { reactive } from 'vue'

const toastState = reactive({
  items: []
})

export function useToast() {
  const show = (message, type = 'error') => {
    const id = crypto.randomUUID()
    toastState.items.push({ id, message, type })
    setTimeout(() => {
      toastState.items = toastState.items.filter((item) => item.id !== id)
    }, 4000)
  }

  return {
    state: toastState,
    show
  }
}
