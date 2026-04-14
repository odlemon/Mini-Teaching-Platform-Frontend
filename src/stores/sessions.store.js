import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useSessionsStore = defineStore('sessions', () => {
  const sessions = ref([])

  function setSessions(list) {
    sessions.value = list
  }

  function updateSession(session) {
    const hasSession = sessions.value.some((item) => item.id === session.id)
    if (hasSession) {
      sessions.value = sessions.value.map((item) => (item.id === session.id ? session : item))
    } else {
      sessions.value = [session, ...sessions.value]
    }
  }

  return { sessions, setSessions, updateSession }
})
