<template>
  <div class="w-full max-w-2xl mx-auto mt-6">
    <!-- ราคาปัจจุบัน (Real-time) -->
    <div class="bg-gradient-to-r from-yellow-600 to-yellow-700 rounded-xl shadow-lg p-6 mb-6">
      <div class="flex justify-between items-center">
        <div>
          <h2 class="text-2xl font-bold text-white">ราคาทองคำปัจจุบัน</h2>
          <p class="text-yellow-100">{{ currentTime }}</p>
        </div>
        <div class="text-right">
          <p class="text-4xl font-bold text-white">{{ formatNumber(currentPrice) }} <span class="text-2xl">USD</span></p>
          <div class="flex items-center justify-end mt-1">
            <span :class="priceChangeClass">
              {{ formatNumber(priceChange) }} ({{ formatNumber(priceChangePercent) }}%)
            </span>
            <TrendIcon :direction="priceChange >= 0 ? 'up' : 'down'" class="ml-1" />
          </div>
        </div>
      </div>
    </div>

    <!-- ราคาในวันที่เลือก -->
    <div v-if="selectedDateData" class="bg-gray-800 rounded-xl shadow-lg p-6 mb-6">
      <h2 class="text-xl font-bold text-yellow-400 mb-4">ราคาทองคำวันที่ {{ selectedDateFormatted }}</h2>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="bg-gray-700 p-4 rounded-lg">
          <h3 class="text-yellow-300 font-medium mb-2">ราคาโดยรวม</h3>
          <div class="space-y-3">
            <PriceItem label="ราคาปัจจุบัน" :value="selectedDateData.price" />
            <PriceItem label="ราคาปิดก่อนหน้า" :value="selectedDateData.prev_close_price" />
            <PriceItem 
              label="เปลี่ยนแปลง" 
              :value="selectedDateData.ch" 
              :percent="selectedDateData.chp"
              :trend="selectedDateData.ch >= 0 ? 'up' : 'down'"
            />
          </div>
        </div>

        <div class="bg-gray-700 p-4 rounded-lg">
          <h3 class="text-yellow-300 font-medium mb-2">ราคาต่อกรัม</h3>
          <div class="space-y-3">
            <PriceItem label="ทองคำ 24K" :value="selectedDateData.price_gram_24k" />
            <PriceItem label="ทองคำ 18K" :value="selectedDateData.price_gram_18k" />
            <PriceItem label="ทองคำ 14K" :value="selectedDateData.price_gram_14k" />
          </div>
        </div>
      </div>
    </div>

    <!-- สถานะการโหลด -->
    <LoadingSpinner v-if="loading" />

    <!-- แสดงข้อผิดพลาด -->
    <ErrorAlert v-if="error" :message="error" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { fetchGoldPriceByDate } from '@/services/goldService'
import PriceItem from '@/components/PriceItem.vue'
import TrendIcon from '@/components/TrendIcon.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import ErrorAlert from '@/components/ErrorAlert.vue'

interface GoldPriceData {
  date: string;
  timestamp: number;
  metal: string;
  exchange: string;
  currency: string;
  price: number;
  prev_close_price: number;
  ch: number;
  chp: number;
  price_gram_24k: number;
  price_gram_22k: number;
  price_gram_21k: number;
  price_gram_20k: number;
  price_gram_18k: number;
  price_gram_16k: number;
  price_gram_14k: number;
  price_gram_10k: number;
}

const props = defineProps<{
  selectedDate?: string
}>()

const loading = ref(false)
const error = ref('')
const currentData = ref<GoldPriceData | null>(null)
const selectedDateData = ref<GoldPriceData | null>(null)
const currentTime = ref('')

// อัพเดทเวลาปัจจุบันทุกนาที
onMounted(() => {
  updateCurrentTime()
  setInterval(updateCurrentTime, 60000)
})

function updateCurrentTime() {
  currentTime.value = new Date().toLocaleString('th-TH', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

// ฟังก์ชันช่วยสำหรับการจัดรูปแบบตัวเลข
const formatNumber = (value: number | undefined) => {
  if (value === undefined || isNaN(value)) return '0.00'
  return value.toFixed(2)
}

// ข้อมูลปัจจุบัน (real-time)
const currentPrice = computed(() => currentData.value?.price)
const priceChange = computed(() => currentData.value?.ch)
const priceChangePercent = computed(() => currentData.value?.chp)

const priceChangeClass = computed(() => {
  return (priceChange.value || 0) >= 0 ? 'text-green-300 font-bold' : 'text-red-300 font-bold'
})

// ข้อมูลวันที่เลือก
const selectedDateFormatted = computed(() => {
  if (!selectedDateData.value?.date) return ''
  return new Date(selectedDateData.value.date).toLocaleDateString('th-TH', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
})

// ดึงข้อมูลปัจจุบัน
async function fetchCurrentData() {
  try {
    const today = new Date().toISOString().split('T')[0]
    currentData.value = await fetchGoldPriceByDate(today)
  } catch (err) {
    console.error('Error fetching current gold price:', err)
  }
}

// ดึงข้อมูลวันที่เลือก
async function fetchSelectedDateData(date: string) {
  try {
    loading.value = true
    error.value = ''
    selectedDateData.value = await fetchGoldPriceByDate(date)
  } catch (err) {
    error.value = 'ไม่สามารถดึงข้อมูลราคาทองคำได้'
    console.error(err)
    selectedDateData.value = null
  } finally {
    loading.value = false
  }
}

watch(() => props.selectedDate, (newDate) => {
  if (newDate) {
    fetchSelectedDateData(newDate)
  }
}, { immediate: true })

// ดึงข้อมูลเริ่มต้น
fetchCurrentData()
</script>