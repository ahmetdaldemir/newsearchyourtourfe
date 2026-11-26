<template>
  <div class="flex items-center gap-1">
    <svg
      v-for="i in 5"
      :key="i"
      :class="[
        'w-4 h-4',
        i <= Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300 dark:text-gray-600'
      ]"
      viewBox="0 0 20 20"
    >
      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
    </svg>
    <span v-if="showValue" class="ml-1 text-sm font-medium text-gray-700 dark:text-gray-300">
      {{ rating.toFixed(1) }}
    </span>
    <span v-if="showCount" class="ml-1 text-sm text-gray-500 dark:text-gray-400">
      ({{ count }})
    </span>
  </div>
</template>

<script setup>
defineProps({
  rating: {
    type: Number,
    required: true,
    validator: (value) => value >= 0 && value <= 5
  },
  showValue: Boolean,
  showCount: Boolean,
  count: Number
})
</script>

