<template>
  <div class="min-h-screen pb-20">
    <!-- Header -->
    <header class="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
      <div class="container-custom py-4">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              SearchYourTour
            </h1>
            <p class="text-xs text-gray-500 dark:text-gray-400">TÜRSAB Registered</p>
          </div>
          <div class="flex items-center gap-3">
            <button
              @click="themeStore.toggleTheme()"
              class="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <svg v-if="!themeStore.isDark" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
              <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </button>
            <router-link
              v-if="!authStore.isAuthenticated"
              to="/login"
              class="btn-secondary text-sm px-4 py-2"
            >
              Login
            </router-link>
            <router-link
              v-else
              to="/profile"
              class="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </router-link>
          </div>
        </div>
      </div>
    </header>

    <main class="container-custom py-6">
      <!-- Search Bar -->
      <SearchBar class="mb-8" />

      <!-- Popular Destinations -->
      <PopularDestinations v-if="!loading && popularDestinations.length" :destinations="popularDestinations" />

      <!-- Daily Tours -->
      <section v-if="!loading && dailyTours.length" class="mb-8">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-2xl font-bold">Daily Tours</h2>
          <button
            @click="$router.push({ name: 'TourListing', query: { category: 'daily' } })"
            class="text-primary-600 dark:text-primary-400 font-semibold text-sm"
          >
            See all
          </button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <TourCard
            v-for="tour in dailyTours.slice(0, 6)"
            :key="tour.id"
            :tour="tour"
          />
        </div>
      </section>

      <!-- Package Tours -->
      <section v-if="!loading && packageTours.length" class="mb-8">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-2xl font-bold">Package Tours</h2>
          <button
            @click="$router.push({ name: 'TourListing', query: { category: 'package' } })"
            class="text-primary-600 dark:text-primary-400 font-semibold text-sm"
          >
            See all
          </button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <TourCard
            v-for="tour in packageTours.slice(0, 6)"
            :key="tour.id"
            :tour="tour"
          />
        </div>
      </section>

      <!-- Recommended Tours -->
      <section v-if="!loading && recommendedTours.length" class="mb-8">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-2xl font-bold">Recommended for You</h2>
          <button
            @click="$router.push({ name: 'TourListing', query: { sortBy: 'rating' } })"
            class="text-primary-600 dark:text-primary-400 font-semibold text-sm"
          >
            See all
          </button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <TourCard
            v-for="tour in recommendedTours.slice(0, 6)"
            :key="tour.id"
            :tour="tour"
          />
        </div>
      </section>

      <!-- Loading State -->
      <div v-if="loading" class="space-y-8">
        <div v-for="i in 3" :key="i" class="space-y-4">
          <Skeleton height="2rem" width="200px" />
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div v-for="j in 3" :key="j" class="card p-4">
              <Skeleton height="12rem" class="mb-4 rounded-xl" />
              <Skeleton height="1.5rem" width="80%" class="mb-2" />
              <Skeleton height="1rem" width="60%" />
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Bottom Navigation -->
    <BottomNav />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useAuthStore } from '@/store/auth'
import { useThemeStore } from '@/store/theme'
import { api } from '@/services/api'
import SearchBar from '@/components/SearchBar.vue'
import PopularDestinations from '@/components/PopularDestinations.vue'
import TourCard from '@/components/TourCard.vue'
import BottomNav from '@/components/BottomNav.vue'
import Skeleton from '@/components/ui/Skeleton.vue'

const authStore = useAuthStore()
const themeStore = useThemeStore()

const loading = ref(true)
const popularDestinations = ref([])
const dailyTours = ref([])
const packageTours = ref([])
const recommendedTours = ref([])

onMounted(async () => {
  try {
    loading.value = true
    
    // Load popular destinations
    const destinationsRes = await api.getPopularDestinations()
    popularDestinations.value = destinationsRes.data

    // Load daily tours
    const dailyRes = await api.getTours({ category: 'daily', limit: 6 })
    dailyTours.value = dailyRes.data

    // Load package tours
    const packageRes = await api.getTours({ category: 'package', limit: 6 })
    packageTours.value = packageRes.data

    // Load recommended (top rated)
    const recommendedRes = await api.getTours({ sortBy: 'rating', limit: 6 })
    recommendedTours.value = recommendedRes.data
  } catch (error) {
    console.error('Error loading homepage data:', error)
    if (window.$toast) {
      window.$toast({
        type: 'error',
        title: 'Error',
        message: 'Failed to load tours. Please try again.',
        duration: 5000
      })
    }
  } finally {
    loading.value = false
  }
})
</script>

