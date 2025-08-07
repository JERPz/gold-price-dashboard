<template>
  <div class="flex flex-col items-center justify-center my-6 p-6 bg-gray-800 rounded-xl shadow-lg max-w-md mx-auto">
    <div class="w-full mb-4">
      <label for="gold-date" class="block text-yellow-400 font-medium mb-2 text-lg">เลือกวันที่ต้องการดูราคา</label>
      <div class="relative">
        <input
          id="gold-date"
          type="date"
          v-model="selectedDate"
          @change="emitSelectedDate"
          class="w-full p-3 border-2 border-gray-600 rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 text-lg"
          :max="maxDate"
        />
        <button
          @click="selectToday"
          class="absolute right-3 top-1/2 transform -translate-y-1/2 text-yellow-400 hover:text-yellow-300 transition-colors"
          title="เลือกวันนี้"
        >
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const selectedDate = ref(new Date().toISOString().split('T')[0])
const emit = defineEmits(['date-selected'])

const maxDate = computed(() => new Date().toISOString().split('T')[0])

const emitSelectedDate = () => {
  if (selectedDate.value) {
    emit('date-selected', selectedDate.value)
  }
}

function selectToday() {
  selectedDate.value = maxDate.value
  emitSelectedDate()
}
</script>

<style>
/* ทำให้ไอคอนปฏิทินมองเห็นชัดในธีมสีเข้ม */
input[type="date"]::-webkit-calendar-picker-indicator {
  filter: invert(1);
  cursor: pointer;
}
input[type="date"]::-webkit-calendar-picker-indicator:hover {
  opacity: 0.8;
}
</style>