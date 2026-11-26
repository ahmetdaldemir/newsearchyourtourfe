<template>
  <div class="min-h-screen pb-24">
    <!-- Loading State -->
    <div v-if="loading" class="space-y-6">
      <Skeleton height="24rem" class="rounded-none" />
      <div class="container-custom space-y-4">
        <Skeleton height="2rem" width="60%" />
        <Skeleton height="1.5rem" width="40%" />
        <Skeleton height="12rem" />
      </div>
    </div>

    <!-- Tour Content -->
    <div v-else-if="tour">
      <!-- Image Carousel -->
      <ImageCarousel :images="tour.images" :alt="tour.title" />

      <!-- Content -->
      <div class="container-custom py-6 space-y-6">
        <!-- Header -->
        <div>
          <div class="flex items-start justify-between mb-2">
            <div class="flex-1">
              <h1 class="text-3xl font-bold mb-2">{{ tour.title }}</h1>
              <p class="text-gray-600 dark:text-gray-400">
                {{ tour.city }}, {{ tour.country }}
              </p>
            </div>
            <button
              @click="toggleFavorite"
              class="p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all"
            >
              <svg
                :class="[
                  'w-6 h-6 transition-colors',
                  isFav ? 'text-red-500 fill-current' : 'text-gray-400'
                ]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>
          </div>
          <div class="flex items-center gap-4 mt-4">
            <Rating :rating="tour.rating" :show-value="true" :show-count="true" :count="tour.reviewCount" />
            <Badge variant="success">{{ tour.availability }}</Badge>
          </div>
        </div>

        <!-- Price & Quick Info -->
        <Card class="p-6">
          <div class="flex items-center justify-between mb-4">
            <div>
              <div v-if="tour.originalPrice" class="text-sm text-gray-400 line-through mb-1">
                ${{ tour.originalPrice }}
              </div>
              <div class="text-3xl font-bold text-primary-600 dark:text-primary-400">
                ${{ tour.price }}
              </div>
              <p class="text-sm text-gray-500 dark:text-gray-400">per person</p>
            </div>
            <div class="text-right space-y-1">
              <div class="text-sm text-gray-600 dark:text-gray-400">Duration</div>
              <div class="font-semibold">{{ tour.duration }}</div>
            </div>
          </div>
        </Card>

        <!-- Tabs -->
        <div>
          <div class="flex gap-2 border-b border-gray-200 dark:border-gray-700 mb-4">
            <button
              v-for="tab in tabs"
              :key="tab.id"
              @click="activeTab = tab.id"
              :class="[
                'px-4 py-2 font-semibold border-b-2 transition-colors',
                activeTab === tab.id
                  ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
              ]"
            >
              {{ tab.label }}
            </button>
          </div>

          <!-- Description Tab -->
          <div v-if="activeTab === 'description'" class="space-y-4">
            <p class="text-gray-700 dark:text-gray-300 leading-relaxed">{{ tour.description }}</p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <h3 class="font-semibold mb-3">Included</h3>
                <ul class="space-y-2">
                  <li v-for="item in tour.included" :key="item" class="flex items-start gap-2">
                    <svg class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                    </svg>
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </Card>
              
              <Card>
                <h3 class="font-semibold mb-3">Not Included</h3>
                <ul class="space-y-2">
                  <li v-for="item in tour.notIncluded" :key="item" class="flex items-start gap-2">
                    <svg class="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
                    </svg>
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </Card>
            </div>
          </div>

          <!-- Schedule Tab -->
          <div v-if="activeTab === 'schedule'" class="space-y-4">
            <div v-for="(item, index) in tour.schedule" :key="index" class="flex gap-4">
              <div class="flex-shrink-0 w-20 text-right">
                <div class="font-semibold text-primary-600 dark:text-primary-400">{{ item.time }}</div>
              </div>
              <div class="flex-1 pb-4 border-l-2 border-gray-200 dark:border-gray-700 pl-4 relative">
                <div class="absolute -left-2 top-0 w-4 h-4 bg-primary-600 rounded-full"></div>
                <div class="font-medium">{{ item.activity }}</div>
              </div>
            </div>
          </div>

          <!-- Itinerary Tab -->
          <div v-if="activeTab === 'itinerary'" class="space-y-4">
            <Card v-for="(day, index) in tour.itinerary" :key="index" class="p-4">
              <div class="flex items-start gap-4">
                <div class="flex-shrink-0 w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center font-bold text-primary-600 dark:text-primary-400">
                  Day {{ day.day }}
                </div>
                <div class="flex-1">
                  <h3 class="font-semibold mb-2">{{ day.title }}</h3>
                  <p class="text-gray-600 dark:text-gray-400">{{ day.description }}</p>
                </div>
              </div>
            </Card>
          </div>

          <!-- Reviews Tab -->
          <div v-if="activeTab === 'reviews'" class="space-y-4">
            <Card v-for="i in 5" :key="i" class="p-4">
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center font-semibold">
                  U{{ i }}
                </div>
                <div class="flex-1">
                  <div class="flex items-center justify-between mb-2">
                    <div>
                      <div class="font-semibold">User {{ i }}</div>
                      <Rating :rating="5 - (i % 2)" class="mt-1" />
                    </div>
                    <span class="text-sm text-gray-500 dark:text-gray-400">2 days ago</span>
                  </div>
                  <p class="text-gray-700 dark:text-gray-300">
                    Amazing experience! The tour was well organized and the guide was very knowledgeable.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>

    <!-- Sticky CTA -->
    <div
      v-if="tour"
      class="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4 safe-area-bottom z-40"
    >
      <div class="container-custom">
        <div class="flex items-center gap-4 mb-4">
          <div class="flex-1">
            <div class="text-sm text-gray-500 dark:text-gray-400">Total for {{ guests }} guest(s)</div>
            <div class="text-2xl font-bold text-primary-600 dark:text-primary-400">
              ${{ (tour.price * guests).toFixed(2) }}
            </div>
          </div>
          <div class="flex items-center gap-2">
            <button
              @click="guests = Math.max(1, guests - 1)"
              class="w-10 h-10 rounded-xl border border-gray-300 dark:border-gray-700 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" />
              </svg>
            </button>
            <span class="w-12 text-center font-semibold">{{ guests }}</span>
            <button
              @click="guests = Math.min(tour.maxGuests, guests + 1)"
              class="w-10 h-10 rounded-xl border border-gray-300 dark:border-gray-700 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
        </div>
        <Button
          full-width
          size="lg"
          @click="handleReserve"
        >
          Reserve Now
        </Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/store/app'
import { api } from '@/services/api'
import ImageCarousel from '@/components/ui/ImageCarousel.vue'
import Card from '@/components/ui/Card.vue'
import Button from '@/components/ui/Button.vue'
import Badge from '@/components/ui/Badge.vue'
import Rating from '@/components/ui/Rating.vue'
import Skeleton from '@/components/ui/Skeleton.vue'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()

const loading = ref(true)
const tour = ref(null)
const activeTab = ref('description')
const guests = ref(1)

const tabs = [
  { id: 'description', label: 'Overview' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'itinerary', label: 'Itinerary' },
  { id: 'reviews', label: 'Reviews' }
]

const isFav = computed(() => tour.value ? appStore.isFavorite(tour.value.id) : false)

async function loadTour() {
  try {
    loading.value = true
    const response = await api.getTour(route.params.id)
    tour.value = response.data
    guests.value = Math.max(tour.value.minGuests, 1)
  } catch (error) {
    console.error('Error loading tour:', error)
    if (window.$toast) {
      window.$toast({
        type: 'error',
        title: 'Error',
        message: 'Tour not found',
        duration: 5000
      })
    }
    router.push({ name: 'TourListing' })
  } finally {
    loading.value = false
  }
}

function toggleFavorite() {
  if (tour.value) {
    appStore.toggleFavorite(tour.value.id)
  }
}

function handleReserve() {
  router.push({
    name: 'Checkout',
    params: { id: tour.value.id },
    query: { guests: guests.value }
  })
}

onMounted(() => {
  loadTour()
})
</script>

<style scoped>
.safe-area-bottom {
  padding-bottom: env(safe-area-inset-bottom);
}
</style>

