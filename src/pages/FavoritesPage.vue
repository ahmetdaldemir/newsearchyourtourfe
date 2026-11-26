<template>
  <div class="min-h-screen pb-20">
    <!-- Header -->
    <header class="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
      <div class="container-custom py-4">
        <div class="flex items-center gap-4">
          <button
            @click="$router.back()"
            class="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 class="text-xl font-bold">Favorites</h1>
        </div>
      </div>
    </header>

    <main class="container-custom py-6">
      <!-- Loading State -->
      <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div v-for="i in 6" :key="i" class="card p-4">
          <Skeleton height="12rem" class="mb-4 rounded-xl" />
          <Skeleton height="1.5rem" width="80%" class="mb-2" />
          <Skeleton height="1rem" width="60%" />
        </div>
      </div>

      <!-- Favorites Grid -->
      <div v-else-if="favoriteTours.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <TourCard
          v-for="tour in favoriteTours"
          :key="tour.id"
          :tour="tour"
        />
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-12">
        <svg class="w-24 h-24 mx-auto text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
        <h3 class="text-xl font-bold mb-2">No favorites yet</h3>
        <p class="text-gray-500 dark:text-gray-400 mb-6">Start adding tours to your favorites!</p>
        <Button @click="$router.push({ name: 'TourListing' })">
          Browse Tours
        </Button>
      </div>
    </main>

    <BottomNav />
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useAppStore } from '@/store/app'
import { api } from '@/services/api'
import TourCard from '@/components/TourCard.vue'
import BottomNav from '@/components/BottomNav.vue'
import Button from '@/components/ui/Button.vue'
import Skeleton from '@/components/ui/Skeleton.vue'

const appStore = useAppStore()

const loading = ref(true)
const favoriteTours = ref([])

async function loadFavorites() {
  try {
    loading.value = true
    const allTours = await api.getTours()
    favoriteTours.value = allTours.data.filter(tour => appStore.isFavorite(tour.id))
  } catch (error) {
    console.error('Error loading favorites:', error)
    if (window.$toast) {
      window.$toast({
        type: 'error',
        title: 'Error',
        message: 'Failed to load favorites. Please try again.',
        duration: 5000
      })
    }
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadFavorites()
})

// Reload when favorites change
watch(() => appStore.favorites, () => {
  loadFavorites()
}, { deep: true })
</script>

