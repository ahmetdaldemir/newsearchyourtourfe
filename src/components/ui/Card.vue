<template>
  <div
    :class="[
      'card',
      padding && 'p-6',
      hover && 'cursor-pointer',
      className
    ]"
    @click="hover && $emit('click', $event)"
  >
    <slot />
  </div>
</template>

<script setup>
defineProps({
  padding: {
    type: Boolean,
    default: true
  },
  hover: Boolean,
  className: String
})

defineEmits(['click'])
</script>

