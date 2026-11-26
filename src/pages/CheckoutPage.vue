<template>
  <div class="min-h-screen pb-6">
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
          <h1 class="text-xl font-bold">Checkout</h1>
        </div>
      </div>
    </header>

    <main v-if="loading" class="container-custom py-6">
      <Skeleton height="20rem" class="mb-4 rounded-xl" />
      <Skeleton height="15rem" class="mb-4 rounded-xl" />
      <Skeleton height="15rem" class="rounded-xl" />
    </main>

    <main v-else-if="tour" class="container-custom py-6 space-y-6">
      <!-- Tour Summary -->
      <Card>
        <div class="flex gap-4">
          <img
            :src="tour.image"
            :alt="tour.title"
            class="w-24 h-24 rounded-xl object-cover"
          />
          <div class="flex-1">
            <h2 class="font-semibold mb-1">{{ tour.title }}</h2>
            <p class="text-sm text-gray-500 dark:text-gray-400 mb-2">
              {{ tour.city }}, {{ tour.country }}
            </p>
            <Rating :rating="tour.rating" :show-value="true" />
          </div>
        </div>
      </Card>

      <!-- Date Selection -->
      <Card>
        <h3 class="font-semibold mb-4">Select Date</h3>
        <input
          v-model="bookingData.date"
          type="date"
          :min="minDate"
          class="input-field w-full"
          required
        />
        <p class="text-sm text-gray-500 dark:text-gray-400 mt-2">
          Available dates are shown in the calendar
        </p>
      </Card>

      <!-- Guest Count -->
      <Card>
        <h3 class="font-semibold mb-4">Number of Guests</h3>
        <div class="flex items-center gap-4">
          <button
            @click="bookingData.guests = Math.max(1, bookingData.guests - 1)"
            class="w-12 h-12 rounded-xl border border-gray-300 dark:border-gray-700 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" />
            </svg>
          </button>
          <span class="text-2xl font-bold flex-1 text-center">{{ bookingData.guests }}</span>
          <button
            @click="bookingData.guests = Math.min(tour.maxGuests, bookingData.guests + 1)"
            class="w-12 h-12 rounded-xl border border-gray-300 dark:border-gray-700 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </Card>

      <!-- Contact Information -->
      <Card>
        <h3 class="font-semibold mb-4">Contact Information</h3>
        <div class="space-y-4">
          <Input
            v-model="bookingData.name"
            label="Full Name"
            placeholder="John Doe"
            required
          />
          <Input
            v-model="bookingData.email"
            type="email"
            label="Email"
            placeholder="john@example.com"
            required
          />
          <Input
            v-model="bookingData.phone"
            type="tel"
            label="Phone Number"
            placeholder="+1 234 567 8900"
            required
          />
        </div>
      </Card>

      <!-- Payment Method -->
      <Card>
        <h3 class="font-semibold mb-4">Payment Method</h3>
        <div class="space-y-4">
          <!-- Stripe Card Input Mock -->
          <div class="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-6 text-center">
            <svg class="w-12 h-12 mx-auto text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            <p class="text-sm text-gray-500 dark:text-gray-400 mb-4">
              Stripe payment integration will be implemented here
            </p>
            <div class="space-y-3">
              <Input
                v-model="paymentData.cardNumber"
                label="Card Number"
                placeholder="1234 5678 9012 3456"
                maxlength="19"
              />
              <div class="grid grid-cols-2 gap-3">
                <Input
                  v-model="paymentData.expiry"
                  label="Expiry"
                  placeholder="MM/YY"
                  maxlength="5"
                />
                <Input
                  v-model="paymentData.cvv"
                  label="CVV"
                  placeholder="123"
                  maxlength="4"
                />
              </div>
            </div>
          </div>
        </div>
      </Card>

      <!-- Booking Summary -->
      <Card>
        <h3 class="font-semibold mb-4">Booking Summary</h3>
        <div class="space-y-3">
          <div class="flex justify-between text-sm">
            <span class="text-gray-600 dark:text-gray-400">Tour Price</span>
            <span>${{ tour.price }} × {{ bookingData.guests }}</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="text-gray-600 dark:text-gray-400">Service Fee</span>
            <span>${{ serviceFee.toFixed(2) }}</span>
          </div>
          <div class="border-t border-gray-200 dark:border-gray-700 pt-3 flex justify-between font-bold text-lg">
            <span>Total</span>
            <span class="text-primary-600 dark:text-primary-400">${{ totalPrice.toFixed(2) }}</span>
          </div>
        </div>
      </Card>

      <!-- Terms -->
      <Card class="bg-gray-50 dark:bg-gray-900/50">
        <label class="flex items-start gap-3 cursor-pointer">
          <input
            v-model="acceptTerms"
            type="checkbox"
            class="mt-1 w-5 h-5 rounded"
            required
          />
          <span class="text-sm text-gray-700 dark:text-gray-300">
            I agree to the <a href="#" class="text-primary-600 dark:text-primary-400 underline">Terms & Conditions</a> and <a href="#" class="text-primary-600 dark:text-primary-400 underline">Privacy Policy</a>
          </span>
        </label>
      </Card>

      <!-- Submit Button -->
      <Button
        full-width
        size="lg"
        :disabled="!canSubmit || processing"
        :loading="processing"
        @click="handleSubmit"
      >
        Complete Booking - ${{ totalPrice.toFixed(2) }}
      </Button>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/store/auth'
import { api } from '@/services/api'
import Card from '@/components/ui/Card.vue'
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/Input.vue'
import Rating from '@/components/ui/Rating.vue'
import Skeleton from '@/components/ui/Skeleton.vue'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const loading = ref(true)
const processing = ref(false)
const tour = ref(null)
const acceptTerms = ref(false)

const bookingData = ref({
  date: route.query.date || '',
  guests: parseInt(route.query.guests) || 1,
  name: authStore.user?.name || '',
  email: authStore.user?.email || '',
  phone: ''
})

const paymentData = ref({
  cardNumber: '',
  expiry: '',
  cvv: ''
})

const minDate = computed(() => {
  const today = new Date()
  return today.toISOString().split('T')[0]
})

const serviceFee = computed(() => {
  if (!tour.value) return 0
  return (tour.value.price * bookingData.value.guests) * 0.05 // 5% service fee
})

const totalPrice = computed(() => {
  if (!tour.value) return 0
  return (tour.value.price * bookingData.value.guests) + serviceFee.value
})

const canSubmit = computed(() => {
  return acceptTerms.value &&
    bookingData.value.date &&
    bookingData.value.name &&
    bookingData.value.email &&
    bookingData.value.phone &&
    paymentData.value.cardNumber &&
    paymentData.value.expiry &&
    paymentData.value.cvv
})

async function loadTour() {
  try {
    loading.value = true
    const response = await api.getTour(route.params.id)
    tour.value = response.data
    bookingData.value.guests = Math.max(tour.value.minGuests, bookingData.value.guests)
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

async function handleSubmit() {
  if (!canSubmit.value) return

  try {
    processing.value = true
    
    // Create booking
    const booking = await api.createBooking({
      tourId: tour.value.id,
      tourTitle: tour.value.title,
      tourImage: tour.value.image,
      date: bookingData.value.date,
      guests: bookingData.value.guests,
      totalPrice: totalPrice.value,
      contactInfo: {
        name: bookingData.value.name,
        email: bookingData.value.email,
        phone: bookingData.value.phone
      }
    })

    if (window.$toast) {
      window.$toast({
        type: 'success',
        title: 'Booking Confirmed!',
        message: 'Your tour has been successfully booked.',
        duration: 5000
      })
    }

    router.push({
      name: 'MyTrips'
    })
  } catch (error) {
    console.error('Error creating booking:', error)
    if (window.$toast) {
      window.$toast({
        type: 'error',
        title: 'Booking Failed',
        message: 'Please try again or contact support.',
        duration: 5000
      })
    }
  } finally {
    processing.value = false
  }
}

onMounted(() => {
  if (!authStore.isAuthenticated) {
    router.push({ name: 'Login', query: { redirect: route.fullPath } })
    return
  }
  loadTour()
})
</script>

