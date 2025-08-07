<template>
  <div class="flex justify-between items-center">
    <span class="text-gray-300">{{ label }}</span>
    <div class="flex items-center">
      <span class="font-bold">{{ formatNumber(value) }} USD</span>
      <template v-if="percent !== undefined">
        <span class="mx-1">|</span>
        <span :class="trendClass">{{ formatNumber(percent) }}%</span>
        <TrendIcon :direction="trend" class="ml-1" />
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import TrendIcon from '@/components/TrendIcon.vue'

const props = defineProps({
  label: {
    type: String,
    required: true
  },
  value: {
    type: Number,
    required: true
  },
  percent: {
    type: Number,
    default: undefined
  },
  trend: {
    type: String as () => 'up' | 'down',
    default: 'up'
  }
})

const formatNumber = (value: number) => {
  return value.toFixed(2)
}

const trendClass = computed(() => {
  return props.trend === 'up' ? 'text-green-300' : 'text-red-300'
})
</script>