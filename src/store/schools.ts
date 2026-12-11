import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getAllSchools } from '@/requests/dashboard'
export const useSchoolsStore = defineStore('schools', () => {
  const schools = ref({})
  function getSchools() {
    getAllSchools().then((response) => {
      console.log(response)
      schools.value = response
    })
  }

  return { schools, getSchools }
})
