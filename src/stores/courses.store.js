import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useCoursesStore = defineStore('courses', () => {
  const courses = ref([])
  const currentCourse = ref(null)

  function setCourses(list) {
    courses.value = list
  }

  function addCourse(course) {
    courses.value = [course, ...courses.value]
  }

  function updateCourse(course) {
    courses.value = courses.value.map((item) => (item.id === course.id ? course : item))
    if (currentCourse.value?.id === course.id) {
      currentCourse.value = course
    }
  }

  function setCurrentCourse(course) {
    currentCourse.value = course
  }

  return {
    courses,
    currentCourse,
    setCourses,
    addCourse,
    updateCourse,
    setCurrentCourse
  }
})
