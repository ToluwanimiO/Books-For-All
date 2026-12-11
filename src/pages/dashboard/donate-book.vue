<template>
  <page-header title="Donate Your Textbooks" />

  <div class="flex gap-8 justify-between">
    <div class="grow">
      <div class="flex items-center mb-3 relative">
        <span
          class="flex items-center text-gray-500 cursor-pointer absolute left-0"
          v-if="currentStep != -1"
          @click="currentStep--"
          ><el-icon class="">
            <arrow-left />
          </el-icon>
          <span class="text-sm">Back</span></span
        >
        <p class="absolute left-1/2 -translate-x-1/2 font-bold">
          {{ currentStep == -1 ? 'Select Institution' : 'Add Books' }}
        </p>
      </div>
      <el-steps style="max-width: 300px" :active="currentStep">
        <el-step title="Pick a School" />
        <el-step title="Add books" />
      </el-steps>

      <pick-school
        v-if="currentStep === -1"
        @school-selected="updateSchool($event)"
      />
      <add-books v-else />
    </div>
    <donation-summary
      :books-length="donatingBooksStore.donatingBooks.length"
      :selected-school="selectedSchool"
      :loading="
        currentStep === -1 || donatingBooksStore.donatingBooks.length === 0
      "
      @submit-donation="submitDonation"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import AddBooks from '@/components/Donate/AddBooks.vue'
// import { useAuthStore } from '@/store/auth'
import { donateBooks } from '@/requests/dashboard'
import { useDonatingBooksStore } from '@/store/donatingBooks'
import { useSchoolsStore } from '@/store/schools'
import PickSchool from '@/components/Donate/PickSchool.vue'
import DonationSummary from '@/components/Donate/DonationSummary.vue'
const donatingBooksStore = useDonatingBooksStore()
const schoolsStore = useSchoolsStore()
const currentStep = ref(-1)
// Store reference
// const authStore = useAuthStore()

// Reactive state
const selectedSchool = ref('---')

const donationList = ref([])
const loading = ref(false)
const updateSchool = (schoolName: string) => {
  selectedSchool.value = schoolName
  currentStep.value++
}

// const isDonor = computed(() => authStore.authProfile.role == 'donor')

// Submit donation
const submitDonation = () => {
  if (!donationList.value.length) {
    ElMessage.error('Please add a book.')
    return
  }
  loading.value = true
  donateBooks(donationList.value)
    .then((response) => {
      ElMessage.success({
        message: response.data.message || 'Donation submitted successfully!',
      })

      loading.value = false
      // Reset form
      donationList.value = []
      selectedSchool.value = '---'
    })
    .catch((err) => {
      loading.value = false
      ElMessage.error({
        message:
          err.response?.data?.message ||
          'Error donating books. Please try again.',
      })
    })
}
onMounted(() => {
  schoolsStore.getSchools()
})
</script>

<style scoped>
.p-6 {
  padding: 24px;
}

.donation-form {
  max-width: 600px;
  margin: auto;
  padding: 20px;
}
</style>
