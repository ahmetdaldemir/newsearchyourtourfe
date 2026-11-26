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
          <div class="flex-1">
            <h1 class="text-xl font-bold">Tours</h1>
            <p v-if="tours.length" class="text-sm text-gray-500 dark:text-gray-400">
              {{ tours.length }} tours found
            </p>
          </div>
          <button
            @click="showFilters = true"
            class="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            <span
              v-if="activeFiltersCount > 0"
              class="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center"
            >
              {{ activeFiltersCount }}
            </span>
          </button>
        </div>
      </div>
    </header>

    <main class="container-custom py-6">
      <!-- Sort Bar -->
      <div class="flex items-center justify-between mb-6">
        <select
          v-model="sortBy"
          class="input-field w-auto"
          @change="loadTours"
        >
          <option value="">Sort by</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>

      <!-- Tours Grid -->
      <div v-if="!loading && tours.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <TourCard
          v-for="tour in tours"
          :key="tour.id"
          :tour="tour"
        />
      </div>

      <!-- Empty State -->
      <div v-if="!loading && !tours.length" class="text-center py-12">
        <svg class="w-24 h-24 mx-auto text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 class="text-xl font-bold mb-2">No tours found</h3>
        <p class="text-gray-500 dark:text-gray-400 mb-4">Try adjusting your filters</p>
        <Button @click="clearFilters">Clear Filters</Button>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div v-for="i in 6" :key="i" class="card p-4">
          <Skeleton height="12rem" class="mb-4 rounded-xl" />
          <Skeleton height="1.5rem" width="80%" class="mb-2" />
          <Skeleton height="1rem" width="60%" />
        </div>
      </div>

      <!-- Load More -->
      <div v-if="!loading && tours.length && hasMore" class="text-center mt-8">
        <Button @click="loadMore" variant="outline">Load More</Button>
      </div>
    </main>

    <!-- Filters Drawer -->
    <Drawer :show="showFilters" title="Filters" @close="showFilters = false">
      <div class="space-y-6">
        <!-- Price Range -->
        <div>
          <label class="block text-sm font-medium mb-3">Price Range</label>
          <div class="grid grid-cols-2 gap-3">
            <Input
              v-model.number="filters.minPrice"
              type="number"
              placeholder="Min"
              class="text-sm"
            />
            <Input
              v-model.number="filters.maxPrice"
              type="number"
              placeholder="Max"
              class="text-sm"
            />
          </div>
        </div>

        <!-- Category -->
        <div>
          <label class="block text-sm font-medium mb-3">Category</label>
          <div class="space-y-2">
            <label class="flex items-center gap-2 cursor-pointer">
              <input
                v-model="filters.category"
                type="radio"
                value=""
                class="w-4 h-4"
              />
              <span>All</span>
            </label>
            <label class="flex items-center gap-2 cursor-pointer">
              <input
                v-model="filters.category"
                type="radio"
                value="daily"
                class="w-4 h-4"
              />
              <span>Daily Tours</span>
            </label>
            <label class="flex items-center gap-2 cursor-pointer">
              <input
                v-model="filters.category"
                type="radio"
                value="package"
                class="w-4 h-4"
              />
              <span>Package Tours</span>
            </label>
          </div>
        </div>

        <!-- Destination -->
        <div>
          <label class="block text-sm font-medium mb-3">Destination</label>
          <Input
            v-model="filters.city"
            placeholder="City name"
          />
        </div>
      </div>

      <template #footer>
        <div class="flex gap-3">
          <Button variant="secondary" full-width @click="clearFilters">Clear</Button>
          <Button full-width @click="applyFilters">Apply Filters</Button>
        </div>
      </template>
    </Drawer>

    <BottomNav />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { api } from '@/services/api'
import TourCard from '@/components/TourCard.vue'
import BottomNav from '@/components/BottomNav.vue'
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/Input.vue'
import Drawer from '@/components/ui/Drawer.vue'
import Skeleton from '@/components/ui/Skeleton.vue'

const route = useRoute()

const loading = ref(false)
const tours = ref([])
const sortBy = ref('')
const showFilters = ref(false)
const hasMore = ref(false)
const page = ref(1)

const filters = ref({
  minPrice: null,
  maxPrice: null,
  category: route.query.category || '',
  city: route.query.city || ''
})

const activeFiltersCount = computed(() => {
  let count = 0
  if (filters.value.minPrice) count++
  if (filters.value.maxPrice) count++
  if (filters.value.category) count++
  if (filters.value.city) count++
  return count
})

async function loadTours() {
  try {
    loading.value = true
    const params = {
      page: page.value,
      limit: 12,
      sortBy: sortBy.value,
      ...filters.value
    }
    
    // Remove null/empty values
    Object.keys(params).forEach(key => {
      if (params[key] === null || params[key] === '') {
        delete params[key]
      }
    })

    const response = await api.getTours(params)
    if (page.value === 1) {
      tours.value = response.data
    } else {
      tours.value.push(...response.data)
    }
    hasMore.value = response.data.length === 12
  } catch (error) {
    console.error('Error loading tours:', error)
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
}

function applyFilters() {
  showFilters.value = false
  page.value = 1
  loadTours()
}

function clearFilters() {
  filters.value = {
    minPrice: null,
    maxPrice: null,
    category: '',
    city: ''
  }
  sortBy.value = ''
  page.value = 1
  loadTours()
}

function loadMore() {
  page.value++
  loadTours()
}

onMounted(() => {
  loadTours()
})

watch(() => route.query, () => {
  filters.value.city = route.query.city || ''
  filters.value.category = route.query.category || ''
  page.value = 1
  loadTours()
}, { immediate: false })
</script>

