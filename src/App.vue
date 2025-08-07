<template>
  <div class="min-h-screen bg-gray-900 text-white px-4 py-8">
    <div class="max-w-4xl mx-auto">
      <header class="text-center mb-8">
        <h1 class="text-4xl font-bold mb-2 text-yellow-400">
          <span class="inline-flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd" />
            </svg>
            ราคาทองคำวันนี้
          </span>
        </h1>
        <p class="text-gray-400 text-lg">ติดตามราคาทองคำล่าสุดและย้อนหลัง</p>
      </header>

      <DatePicker @date-selected="handleDateSelected" />
      <GoldPriceDisplay :selected-date="selectedDate" />

      <footer class="mt-12 text-center text-gray-500 text-sm">
        <p>ข้อมูลราคาทองคำอ้างอิงจาก GoldAPI.io • อัปเดตล่าสุด: {{ lastUpdate }}</p>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import DatePicker from '@/components/DatePicker.vue'
import GoldPriceDisplay from '@/components/GoldPriceDisplay.vue'

const selectedDate = ref<string>('')

const lastUpdate = computed(() => {
  return new Date().toLocaleString('th-TH', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
})

function handleDateSelected(date: string) {
  selectedDate.value = date
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Kanit:wght@400;600&display=swap');

body {
  font-family: 'Kanit', sans-serif;
}
</style>