import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const loading = ref(false)
  const favorites = ref(JSON.parse(localStorage.getItem('favorites') || '[]'))
  const searchHistory = ref(JSON.parse(localStorage.getItem('searchHistory') || '[]'))

  function setLoading(value) {
    loading.value = value
  }

  function toggleFavorite(tourId) {
    const index = favorites.value.indexOf(tourId)
    if (index > -1) {
      favorites.value.splice(index, 1)
    } else {
      favorites.value.push(tourId)
    }
    localStorage.setItem('favorites', JSON.stringify(favorites.value))
  }

  function isFavorite(tourId) {
    return favorites.value.includes(tourId)
  }

  function addToSearchHistory(search) {
    const existing = searchHistory.value.findIndex(s => s.query === search.query)
    if (existing > -1) {
      searchHistory.value.splice(existing, 1)
    }
    searchHistory.value.unshift(search)
    if (searchHistory.value.length > 10) {
      searchHistory.value = searchHistory.value.slice(0, 10)
    }
    localStorage.setItem('searchHistory', JSON.stringify(searchHistory.value))
  }

  return {
    loading,
    favorites,
    searchHistory,
    setLoading,
    toggleFavorite,
    isFavorite,
    addToSearchHistory
  }
})

