<template>
  <Teleport to="body">
    <div class="fixed top-4 right-4 z-50 space-y-2 pointer-events-none">
      <TransitionGroup name="toast">
        <div
          v-for="toast in toasts"
          :key="toast.id"
          :class="[
            'pointer-events-auto card p-4 min-w-[300px] max-w-md',
            toast.type === 'success' && 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800',
            toast.type === 'error' && 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800',
            toast.type === 'info' && 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800',
            toast.type === 'warning' && 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800'
          ]"
        >
          <div class="flex items-start gap-3">
            <div class="flex-1">
              <p class="font-semibold text-sm">{{ toast.title }}</p>
              <p v-if="toast.message" class="text-sm mt-1 opacity-90">{{ toast.message }}</p>
            </div>
            <button
              @click="removeToast(toast.id)"
              class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const toasts = ref([])

function showToast(toast) {
  const id = Date.now()
  toasts.value.push({ id, ...toast })
  
  setTimeout(() => {
    removeToast(id)
  }, toast.duration || 5000)
}

function removeToast(id) {
  const index = toasts.value.findIndex(t => t.id === id)
  if (index > -1) {
    toasts.value.splice(index, 1)
  }
}

onMounted(() => {
  // Make toast function available globally
  window.$toast = showToast
})

defineExpose({ showToast })
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(100%);
}
</style>

