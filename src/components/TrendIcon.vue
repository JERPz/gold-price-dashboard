<template>
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    class="h-5 w-5" 
    :class="direction === 'up' ? 'text-green-300' : 'text-red-300'" 
    viewBox="0 0 20 20" 
    fill="currentColor"
  >
    <path 
      v-if="direction === 'up'"
      fill-rule="evenodd" 
      d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" 
      clip-rule="evenodd" 
    />
    <path 
      v-else
      fill-rule="evenodd" 
      d="M12 13a1 1 0 100 2h5a1 1 0 001-1v-5a1 1 0 10-2 0v2.586l-4.293-4.293a1 1 0 00-1.414 0L8 9.586l-4.293-4.293a1 1 0 00-1.414 1.414l5 5a1 1 0 001.414 0L11 9.414 14.586 13H12z" 
      clip-rule="evenodd" 
    />
  </svg>
</template>

<script setup lang="ts">
defineProps({
  direction: {
    type: String as () => 'up' | 'down',
    default: 'up'
  }
})
</script>