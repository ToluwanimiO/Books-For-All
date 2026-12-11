<template>
  <section class="shadow-md rounded-xl border border-gray-100 p-5 h-fit">
    <h2 class="text-2xl! font-bold">Donation Summary</h2>
    <div class="border-b border-b-indigo-100! py-3">
      <div class="flex justify-between items-center">
        <span class="">Total Books:</span>
        <span id="bookCount" class="font-bold text-primary">{{
          booksLength
        }}</span>
      </div>
      <div class="flex justify-between items-center">
        <span class="">Donating To:</span>
        <span class="font-bold text-gray-600">{{ selectedSchool }}</span>
      </div>
    </div>

    <div class="pt-3 border-t border-outline-variant">
      <el-button
        type="primary"
        :disabled="loading"
        class="w-100"
        @click="emit('submit-donation')"
        >Submit Donation</el-button
      >

      <p class="my-3 text-center">
        By submitting, you agree to our
        <a class="underline!" href="#">Donation Guidelines</a>.
      </p>
    </div>

    <!-- Decorative Branding -->
    <div class="mt-xl overflow-hidden rounded-lg h-32 relative">
      <img
        alt="Scholarly aesthetic"
        class="absolute inset-0 w-full h-full object-cover grayscale opacity-20"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTd1wWOZl_V6vhzEgp1TLqdMlsNY-EOE0HhkyJgQE3B5eikuHvIDl2N2XC0lvMmOF47PtpPBLPaEkA5B1JtDg-KqfXGz8yr9zmwmayq3i2Nh9OvgwnxjO5dlj1QuZyqhMuKBjm_0f0tGO3vgJYrZJt7UZrt6-s1ZQNkXHRhPL2uGZ9DSAGlWiY556tHMx4j2lPTRTvH9wI8ldfIC-klzW4P7X5Kr9opqmGjmePLYn4HgYdl4tWxquNSnFGkPO-ARU-KYhBlDxYh2s"
      />
      <div
        class="absolute inset-0 bg-primary-container/10 flex items-center justify-center p-md"
      >
        <p class="text-label-md font-bold text-center text-primary">
          "Every book donated is a barrier removed for another student."
        </p>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
defineProps({
  booksLength: {
    type: Number,
    required: true,
  },
  selectedSchool: {
    type: String,
    required: true,
  },
  loading: {
    type: Boolean,
    required: true,
  },
})
const emit = defineEmits(['submit-donation'])
</script>
