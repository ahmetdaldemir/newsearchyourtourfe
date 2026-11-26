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
          <h1 class="text-xl font-bold">My Trips</h1>
        </div>
      </div>
    </header>

    <main class="container-custom py-6">
      <!-- Loading State -->
      <div v-if="loading" class="space-y-4">
        <div v-for="i in 3" :key="i" class="card p-4">
          <Skeleton height="8rem" class="mb-4 rounded-xl" />
          <Skeleton height="1.5rem" width="60%" class="mb-2" />
          <Skeleton height="1rem" width="40%" />
        </div>
      </div>

      <!-- Bookings List -->
      <div v-else-if="bookings.length" class="space-y-4">
        <div
          v-for="booking in bookings"
          :key="booking.id"
          class="card overflow-hidden"
        >
          <div class="flex gap-4 p-4">
            <img
              :src="booking.tourImage"
              :alt="booking.tourTitle"
              class="w-24 h-24 rounded-xl object-cover"
            />
            <div class="flex-1">
              <div class="flex items-start justify-between mb-2">
                <h3 class="font-semibold flex-1">{{ booking.tourTitle }}</h3>
                <Badge
                  :variant="getStatusVariant(booking.status)"
                  class="ml-2"
                >
                  {{ booking.status }}
                </Badge>
              </div>
              <div class="space-y-1 text-sm text-gray-600 dark:text-gray-400 mb-3">
                <div class="flex items-center gap-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>{{ formatDate(booking.date) }}</span>
                </div>
                <div class="flex items-center gap-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                  <span>{{ booking.guests }} {{ booking.guests === 1 ? 'guest' : 'guests' }}</span>
                </div>
                <div class="font-semibold text-primary-600 dark:text-primary-400">
                  ${{ booking.totalPrice.toFixed(2) }}
                </div>
              </div>
              <div class="flex gap-2">
                <Button
                  v-if="booking.status === 'upcoming'"
                  variant="outline"
                  size="sm"
                  @click="viewDetails(booking)"
                >
                  View Details
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  @click="downloadVoucher(booking)"
                >
                  <svg class="w-4 h-4 inline-block mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download Voucher
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-12">
        <svg class="w-24 h-24 mx-auto text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h3 class="text-xl font-bold mb-2">No trips yet</h3>
        <p class="text-gray-500 dark:text-gray-400 mb-6">Start exploring amazing tours!</p>
        <Button @click="$router.push({ name: 'TourListing' })">
          Browse Tours
        </Button>
      </div>
    </main>

    <BottomNav />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { api } from '@/services/api'
import BottomNav from '@/components/BottomNav.vue'
import Button from '@/components/ui/Button.vue'
import Badge from '@/components/ui/Badge.vue'
import Skeleton from '@/components/ui/Skeleton.vue'

const router = useRouter()

const loading = ref(true)
const bookings = ref([])

function getStatusVariant(status) {
  const variants = {
    upcoming: 'primary',
    completed: 'success',
    canceled: 'danger'
  }
  return variants[status] || 'primary'
}

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

function viewDetails(booking) {
  router.push({ name: 'TourDetail', params: { id: booking.tourId } })
}

function downloadVoucher(booking) {
  // Mock voucher download
  if (window.$toast) {
    window.$toast({
      type: 'info',
      title: 'Voucher Download',
      message: 'Voucher download will be implemented with actual PDF generation.',
      duration: 3000
    })
  }
  // In production, this would trigger actual PDF download
  // window.open(booking.voucherUrl, '_blank')
}

async function loadBookings() {
  try {
    loading.value = true
    const response = await api.getBookings()
    bookings.value = response.data
  } catch (error) {
    console.error('Error loading bookings:', error)
    if (window.$toast) {
      window.$toast({
        type: 'error',
        title: 'Error',
        message: 'Failed to load bookings. Please try again.',
        duration: 5000
      })
    }
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadBookings()
})
</script>

