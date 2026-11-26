<template>
  <div
    class="card overflow-hidden cursor-pointer group"
    @click="$router.push(`/tours/${tour.id}`)"
  >
    <div class="relative h-48 overflow-hidden">
      <img
        :src="tour.image"
        :alt="tour.title"
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        loading="lazy"
      />
      <div class="absolute top-3 left-3 flex flex-wrap gap-2">
        <Badge
          v-for="tag in tour.tags?.slice(0, 2)"
          :key="tag"
          variant="primary"
          class="text-xs"
        >
          {{ tag }}
        </Badge>
      </div>
      <button
        @click.stop="toggleFavorite"
        class="absolute top-3 right-3 p-2 rounded-full bg-white/90 dark:bg-gray-800/90 hover:bg-white dark:hover:bg-gray-800 transition-all"
      >
        <svg
          :class="[
            'w-5 h-5 transition-colors',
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
      <div
        v-if="tour.originalPrice"
        class="absolute bottom-3 right-3 bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-semibold"
      >
        {{ discountPercent }}% OFF
      </div>
    </div>
    <div class="p-4">
      <div class="flex items-start justify-between mb-2">
        <div class="flex-1">
          <h3 class="font-semibold text-lg mb-1 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {{ tour.title }}
          </h3>
          <p class="text-sm text-gray-500 dark:text-gray-400">
            {{ tour.city }}, {{ tour.country }}
          </p>
        </div>
      </div>
      <div class="flex items-center justify-between mt-3">
        <div>
          <Rating :rating="tour.rating" :show-value="true" :show-count="true" :count="tour.reviewCount" />
          <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">{{ tour.duration }}</p>
        </div>
        <div class="text-right">
          <div v-if="tour.originalPrice" class="text-sm text-gray-400 line-through">
            ${{ tour.originalPrice }}
          </div>
          <div class="text-xl font-bold text-primary-600 dark:text-primary-400">
            ${{ tour.price }}
          </div>
          <p class="text-xs text-gray-500 dark:text-gray-400">per person</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/store/app'
import Badge from '@/components/ui/Badge.vue'
import Rating from '@/components/ui/Rating.vue'

const props = defineProps({
  tour: {
    type: Object,
    required: true
  }
})

const router = useRouter()
const appStore = useAppStore()

const isFav = computed(() => appStore.isFavorite(props.tour.id))

const discountPercent = computed(() => {
  if (!props.tour.originalPrice) return 0
  return Math.round(((props.tour.originalPrice - props.tour.price) / props.tour.originalPrice) * 100)
})

function toggleFavorite() {
  appStore.toggleFavorite(props.tour.id)
  if (window.$toast) {
    window.$toast({
      type: isFav.value ? 'info' : 'success',
      title: isFav.value ? 'Removed from favorites' : 'Added to favorites',
      duration: 2000
    })
  }
}
</script>

