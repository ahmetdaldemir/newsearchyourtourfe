<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div
        v-if="show"
        class="fixed inset-0 z-50"
        @click.self="$emit('close')"
      >
        <div class="fixed inset-0 bg-black/50 backdrop-blur-sm" @click="$emit('close')" />
        <div
          :class="[
            'fixed bg-white dark:bg-gray-800 shadow-2xl',
            position === 'left' && 'left-0 top-0 bottom-0 w-full max-w-md',
            position === 'right' && 'right-0 top-0 bottom-0 w-full max-w-md',
            position === 'bottom' && 'left-0 right-0 bottom-0 max-h-[90vh] rounded-t-3xl',
            className
          ]"
        >
          <div v-if="title || $slots.header" class="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between z-10">
            <h3 v-if="title" class="text-xl font-bold">{{ title }}</h3>
            <slot name="header" />
            <button
              @click="$emit('close')"
              class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 ml-auto"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div class="p-6 overflow-y-auto" :style="{ maxHeight: position === 'bottom' ? 'calc(90vh - 80px)' : 'calc(100vh - 80px)' }">
            <slot />
          </div>
          <div v-if="$slots.footer" class="sticky bottom-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-6 py-4">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
defineProps({
  show: Boolean,
  title: String,
  position: {
    type: String,
    default: 'right',
    validator: (value) => ['left', 'right', 'bottom'].includes(value)
  },
  className: String
})

defineEmits(['close'])
</script>

<style scoped>
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.3s ease;
}

.drawer-enter-active .bg-white,
.drawer-leave-active .bg-white {
  transition: transform 0.3s ease;
}

.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}

.drawer-enter-from .bg-white[class*="right"],
.drawer-leave-to .bg-white[class*="right"] {
  transform: translateX(100%);
}

.drawer-enter-from .bg-white[class*="left"],
.drawer-leave-to .bg-white[class*="left"] {
  transform: translateX(-100%);
}

.drawer-enter-from .bg-white[class*="bottom"],
.drawer-leave-to .bg-white[class*="bottom"] {
  transform: translateY(100%);
}
</style>

