<template>
  <section class="mb-8">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-2xl font-bold">Popular Destinations</h2>
      <button
        @click="$router.push({ name: 'TourListing' })"
        class="text-primary-600 dark:text-primary-400 font-semibold text-sm"
      >
        See all
      </button>
    </div>
    <div class="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
      <div
        v-for="destination in destinations"
        :key="destination.id"
        class="flex-shrink-0 w-64 cursor-pointer group"
        @click="$router.push({ name: 'TourListing', query: { city: destination.name } })"
      >
        <div class="relative h-40 rounded-2xl overflow-hidden">
          <img
            :src="destination.image"
            :alt="destination.name"
            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div class="absolute bottom-4 left-4 right-4">
            <h3 class="text-white font-bold text-lg mb-1">{{ destination.name }}</h3>
            <p class="text-white/90 text-sm">{{ destination.tourCount }} tours available</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  destinations: {
    type: Array,
    required: true
  }
})
</script>

<style scoped>
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
</style>

