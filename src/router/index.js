import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/store/auth'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/pages/HomePage.vue'),
    meta: { title: 'SearchYourTour - Discover Amazing Tours' }
  },
  {
    path: '/tours',
    name: 'TourListing',
    component: () => import('@/pages/TourListingPage.vue'),
    meta: { title: 'Tours - SearchYourTour' }
  },
  {
    path: '/tours/:id',
    name: 'TourDetail',
    component: () => import('@/pages/TourDetailPage.vue'),
    meta: { title: 'Tour Details - SearchYourTour' }
  },
  {
    path: '/checkout/:id',
    name: 'Checkout',
    component: () => import('@/pages/CheckoutPage.vue'),
    meta: { 
      title: 'Checkout - SearchYourTour',
      requiresAuth: true 
    }
  },
  {
    path: '/my-trips',
    name: 'MyTrips',
    component: () => import('@/pages/MyTripsPage.vue'),
    meta: { 
      title: 'My Trips - SearchYourTour',
      requiresAuth: true 
    }
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/pages/LoginPage.vue'),
    meta: { title: 'Login - SearchYourTour' }
  },
  {
    path: '/signup',
    name: 'Signup',
    component: () => import('@/pages/SignupPage.vue'),
    meta: { title: 'Sign Up - SearchYourTour' }
  },
  {
    path: '/favorites',
    name: 'Favorites',
    component: () => import('@/pages/FavoritesPage.vue'),
    meta: { title: 'Favorites - SearchYourTour' }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('@/pages/ProfilePage.vue'),
    meta: { 
      title: 'Profile - SearchYourTour',
      requiresAuth: true 
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/pages/NotFoundPage.vue'),
    meta: { title: '404 - Page Not Found' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0, behavior: 'smooth' }
    }
  }
})

// Navigation guards
router.beforeEach((to, from, next) => {
  // Update document title
  document.title = to.meta.title || 'SearchYourTour'

  // Check authentication
  if (to.meta.requiresAuth) {
    const authStore = useAuthStore()
    if (!authStore.isAuthenticated) {
      next({ name: 'Login', query: { redirect: to.fullPath } })
      return
    }
  }

  next()
})

export default router

