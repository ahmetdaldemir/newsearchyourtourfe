import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('auth_token') || null)

  const isAuthenticated = computed(() => !!token.value && !!user.value)

  function login(credentials) {
    // Mock login - replace with actual API call
    return new Promise((resolve) => {
      setTimeout(() => {
        token.value = 'mock_token_' + Date.now()
        user.value = {
          id: 1,
          name: credentials.email.split('@')[0],
          email: credentials.email,
          avatar: null
        }
        localStorage.setItem('auth_token', token.value)
        resolve(user.value)
      }, 500)
    })
  }

  function loginWithGoogle() {
    // Mock Google login
    return new Promise((resolve) => {
      setTimeout(() => {
        token.value = 'mock_google_token_' + Date.now()
        user.value = {
          id: 2,
          name: 'Google User',
          email: 'user@gmail.com',
          avatar: 'https://ui-avatars.com/api/?name=Google+User'
        }
        localStorage.setItem('auth_token', token.value)
        resolve(user.value)
      }, 500)
    })
  }

  function signup(userData) {
    // Mock signup - replace with actual API call
    return new Promise((resolve) => {
      setTimeout(() => {
        token.value = 'mock_token_' + Date.now()
        user.value = {
          id: Date.now(),
          name: userData.name,
          email: userData.email,
          avatar: null
        }
        localStorage.setItem('auth_token', token.value)
        resolve(user.value)
      }, 500)
    })
  }

  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem('auth_token')
  }

  function loadUser() {
    // Load user from token - replace with actual API call
    if (token.value) {
      user.value = {
        id: 1,
        name: 'Demo User',
        email: 'demo@example.com',
        avatar: null
      }
    }
  }

  return {
    user,
    token,
    isAuthenticated,
    login,
    loginWithGoogle,
    signup,
    logout,
    loadUser
  }
})

