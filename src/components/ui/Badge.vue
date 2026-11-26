<template>
  <span
    :class="[
      'badge',
      variant === 'primary' && 'badge-primary',
      variant === 'success' && 'badge-success',
      variant === 'warning' && 'badge-warning',
      variant === 'danger' && 'badge-danger',
      className
    ]"
  >
    <slot />
  </span>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'success', 'warning', 'danger'].includes(value)
  },
  className: String
})
</script>

