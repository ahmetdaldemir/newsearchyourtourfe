<template>
  <div class="card p-4">
    <div class="space-y-3">
      <!-- Destination -->
      <div class="flex items-center gap-3">
        <div class="flex-shrink-0">
          <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <input
          v-model="searchData.destination"
          type="text"
          placeholder="Where to?"
          class="flex-1 input-field"
          @focus="$emit('focus')"
        />
      </div>

      <div class="grid grid-cols-2 gap-3">
        <!-- Dates -->
        <div class="flex items-center gap-3">
          <div class="flex-shrink-0">
            <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <input
            v-model="searchData.date"
            type="date"
            :min="minDate"
            class="flex-1 input-field text-sm"
            @focus="$emit('focus')"
          />
        </div>

        <!-- Guests -->
        <div class="flex items-center gap-3">
          <div class="flex-shrink-0">
            <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <input
            v-model.number="searchData.guests"
            type="number"
            placeholder="Guests"
            min="1"
            class="flex-1 input-field text-sm"
            @focus="$emit('focus')"
          />
        </div>
      </div>

      <Button
        full-width
        @click="handleSearch"
        class="mt-2"
      >
        <svg class="w-5 h-5 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        Search Tours
      </Button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/store/app'
import Button from '@/components/ui/Button.vue'

const router = useRouter()
const appStore = useAppStore()

const searchData = ref({
  destination: '',
  date: '',
  guests: 1
})

const minDate = computed(() => {
  const today = new Date()
  return today.toISOString().split('T')[0]
})

function handleSearch() {
  appStore.addToSearchHistory({
    query: searchData.value.destination || 'Anywhere',
    date: searchData.value.date,
    guests: searchData.value.guests
  })
  
  router.push({
    name: 'TourListing',
    query: {
      destination: searchData.value.destination,
      date: searchData.value.date,
      guests: searchData.value.guests
    }
  })
}

defineEmits(['focus'])
</script>

