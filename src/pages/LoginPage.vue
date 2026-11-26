<template>
  <div class="min-h-screen flex items-center justify-center p-4">
    <div class="w-full max-w-md">
      <!-- Logo -->
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent mb-2">
          SearchYourTour
        </h1>
        <p class="text-gray-500 dark:text-gray-400">Welcome back!</p>
      </div>

      <Card class="space-y-6">
        <!-- Email Login -->
        <form @submit.prevent="handleLogin" class="space-y-4">
          <Input
            v-model="credentials.email"
            type="email"
            label="Email"
            placeholder="your@email.com"
            required
            autocomplete="email"
          />
          <Input
            v-model="credentials.password"
            type="password"
            label="Password"
            placeholder="••••••••"
            required
            autocomplete="current-password"
          />
          <div class="flex items-center justify-between">
            <label class="flex items-center gap-2 cursor-pointer">
              <input
                v-model="rememberMe"
                type="checkbox"
                class="w-4 h-4 rounded"
              />
              <span class="text-sm text-gray-600 dark:text-gray-400">Remember me</span>
            </label>
            <a href="#" class="text-sm text-primary-600 dark:text-primary-400 hover:underline">
              Forgot password?
            </a>
          </div>
          <Button
            type="submit"
            full-width
            :loading="loading"
            :disabled="!canSubmit"
          >
            Sign In
          </Button>
        </form>

        <!-- Divider -->
        <div class="relative">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-gray-300 dark:border-gray-700"></div>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="px-2 bg-white dark:bg-gray-800 text-gray-500">Or continue with</span>
          </div>
        </div>

        <!-- Social Login -->
        <Button
          variant="outline"
          full-width
          :loading="googleLoading"
          @click="handleGoogleLogin"
        >
          <svg class="w-5 h-5 inline-block mr-2" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </Button>

        <!-- Sign Up Link -->
        <p class="text-center text-sm text-gray-600 dark:text-gray-400">
          Don't have an account?
          <router-link
            to="/signup"
            class="text-primary-600 dark:text-primary-400 font-semibold hover:underline"
          >
            Sign up
          </router-link>
        </p>
      </Card>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/store/auth'
import Card from '@/components/ui/Card.vue'
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/Input.vue'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const loading = ref(false)
const googleLoading = ref(false)
const rememberMe = ref(false)

const credentials = ref({
  email: '',
  password: ''
})

const canSubmit = computed(() => {
  return credentials.value.email && credentials.value.password
})

async function handleLogin() {
  if (!canSubmit.value) return

  try {
    loading.value = true
    await authStore.login(credentials.value)
    
    if (window.$toast) {
      window.$toast({
        type: 'success',
        title: 'Welcome back!',
        message: 'You have been successfully logged in.',
        duration: 3000
      })
    }

    const redirect = route.query.redirect || '/'
    router.push(redirect)
  } catch (error) {
    console.error('Login error:', error)
    if (window.$toast) {
      window.$toast({
        type: 'error',
        title: 'Login Failed',
        message: 'Invalid email or password. Please try again.',
        duration: 5000
      })
    }
  } finally {
    loading.value = false
  }
}

async function handleGoogleLogin() {
  try {
    googleLoading.value = true
    await authStore.loginWithGoogle()
    
    if (window.$toast) {
      window.$toast({
        type: 'success',
        title: 'Welcome!',
        message: 'You have been successfully logged in.',
        duration: 3000
      })
    }

    const redirect = route.query.redirect || '/'
    router.push(redirect)
  } catch (error) {
    console.error('Google login error:', error)
    if (window.$toast) {
      window.$toast({
        type: 'error',
        title: 'Login Failed',
        message: 'Failed to sign in with Google. Please try again.',
        duration: 5000
      })
    }
  } finally {
    googleLoading.value = false
  }
}
</script>

