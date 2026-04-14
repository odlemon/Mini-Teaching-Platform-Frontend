import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useEnrollmentsStore = defineStore('enrollments', () => {
  const enrollments = ref([])

  function setEnrollments(list) {
    enrollments.value = list
  }

  function addEnrollment(enrollment) {
    enrollments.value = [enrollment, ...enrollments.value]
  }

  return { enrollments, setEnrollments, addEnrollment }
})
