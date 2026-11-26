<template>
  <div class="min-h-screen flex items-center justify-center p-4">
    <div class="text-center">
      <div class="text-9xl font-bold text-primary-600 dark:text-primary-400 mb-4">404</div>
      <h1 class="text-3xl font-bold mb-4">Page Not Found</h1>
      <p class="text-gray-500 dark:text-gray-400 mb-8 max-w-md">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div class="flex gap-4 justify-center">
        <Button @click="$router.push({ name: 'Home' })">
          Go Home
        </Button>
        <Button variant="outline" @click="$router.back()">
          Go Back
        </Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import Button from '@/components/ui/Button.vue'
</script>

