// Mock API service - Replace with actual API endpoints

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

// Simulate network delay
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms))

// Mock data
const mockTours = [
  {
    id: 1,
    title: 'Cappadocia Hot Air Balloon Experience',
    city: 'Cappadocia',
    country: 'Turkey',
    duration: '4 hours',
    price: 150,
    originalPrice: 180,
    rating: 4.8,
    reviewCount: 1247,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800',
      'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=800'
    ],
    category: 'daily',
    tags: ['Best Seller', 'Adventure'],
    description: 'Experience the magical sunrise over Cappadocia\'s fairy chimneys in a hot air balloon.',
    included: ['Hotel pickup', 'Breakfast', 'Certificate'],
    notIncluded: ['Gratuities', 'Personal expenses'],
    schedule: [
      { time: '05:00', activity: 'Hotel pickup' },
      { time: '05:30', activity: 'Arrive at launch site' },
      { time: '06:00', activity: 'Balloon flight (1 hour)' },
      { time: '07:30', activity: 'Champagne celebration' },
      { time: '08:00', activity: 'Return to hotel' }
    ],
    itinerary: [
      { day: 1, title: 'Morning Flight', description: 'Early morning hot air balloon ride over unique rock formations.' }
    ],
    location: { lat: 38.6431, lng: 34.8331 },
    availability: 'Available',
    maxGuests: 20,
    minGuests: 1
  },
  {
    id: 2,
    title: 'Istanbul Old City Walking Tour',
    city: 'Istanbul',
    country: 'Turkey',
    duration: '6 hours',
    price: 45,
    originalPrice: null,
    rating: 4.9,
    reviewCount: 2156,
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800',
    images: [
      'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800',
      'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=800'
    ],
    category: 'daily',
    tags: ['Best Seller', 'Cultural'],
    description: 'Explore the historic heart of Istanbul including Hagia Sophia, Blue Mosque, and Grand Bazaar.',
    included: ['Professional guide', 'Entrance fees', 'Lunch'],
    notIncluded: ['Gratuities', 'Personal expenses'],
    schedule: [
      { time: '09:00', activity: 'Meet at Sultanahmet Square' },
      { time: '09:30', activity: 'Hagia Sophia visit' },
      { time: '11:00', activity: 'Blue Mosque visit' },
      { time: '12:30', activity: 'Lunch break' },
      { time: '14:00', activity: 'Grand Bazaar exploration' },
      { time: '15:00', activity: 'Tour ends' }
    ],
    itinerary: [
      { day: 1, title: 'Historic Sites', description: 'Visit iconic landmarks of Istanbul.' }
    ],
    location: { lat: 41.0082, lng: 28.9784 },
    availability: 'Available',
    maxGuests: 25,
    minGuests: 1
  },
  {
    id: 3,
    title: 'Pamukkale & Hierapolis Day Trip',
    city: 'Pamukkale',
    country: 'Turkey',
    duration: '12 hours',
    price: 85,
    originalPrice: 100,
    rating: 4.7,
    reviewCount: 892,
    image: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=800',
    images: [
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=800',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800'
    ],
    category: 'daily',
    tags: ['Nature', 'Historical'],
    description: 'Visit the stunning white travertine terraces and ancient Hierapolis ruins.',
    included: ['Transportation', 'Entrance fees', 'Lunch', 'Guide'],
    notIncluded: ['Gratuities', 'Personal expenses'],
    schedule: [
      { time: '06:00', activity: 'Hotel pickup' },
      { time: '11:00', activity: 'Arrive at Pamukkale' },
      { time: '11:30', activity: 'Travertine terraces visit' },
      { time: '13:00', activity: 'Lunch' },
      { time: '14:00', activity: 'Hierapolis ruins tour' },
      { time: '16:00', activity: 'Return journey' },
      { time: '18:00', activity: 'Hotel drop-off' }
    ],
    itinerary: [
      { day: 1, title: 'Pamukkale Tour', description: 'Explore natural wonders and ancient history.' }
    ],
    location: { lat: 37.9200, lng: 29.1200 },
    availability: 'Available',
    maxGuests: 30,
    minGuests: 2
  },
  {
    id: 4,
    title: '7-Day Turkey Highlights Package',
    city: 'Multiple Cities',
    country: 'Turkey',
    duration: '7 days',
    price: 1200,
    originalPrice: 1500,
    rating: 4.9,
    reviewCount: 456,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'
    ],
    category: 'package',
    tags: ['Best Seller', 'Multi-day'],
    description: 'Comprehensive tour covering Istanbul, Cappadocia, Pamukkale, and Ephesus.',
    included: ['Hotels', 'Breakfast', 'Transportation', 'Guides', 'Some meals'],
    notIncluded: ['International flights', 'Some meals', 'Gratuities'],
    schedule: [],
    itinerary: [
      { day: 1, title: 'Istanbul Arrival', description: 'Arrive in Istanbul, city tour.' },
      { day: 2, title: 'Istanbul Exploration', description: 'Visit major landmarks.' },
      { day: 3, title: 'Cappadocia', description: 'Fly to Cappadocia, cave hotel stay.' },
      { day: 4, title: 'Cappadocia Tour', description: 'Hot air balloon and valley tours.' },
      { day: 5, title: 'Pamukkale', description: 'Visit travertine terraces.' },
      { day: 6, title: 'Ephesus', description: 'Ancient city exploration.' },
      { day: 7, title: 'Departure', description: 'Return to Istanbul and departure.' }
    ],
    location: { lat: 39.9334, lng: 32.8597 },
    availability: 'Available',
    maxGuests: 20,
    minGuests: 2
  }
]

const mockBookings = [
  {
    id: 1,
    tourId: 1,
    tourTitle: 'Cappadocia Hot Air Balloon Experience',
    tourImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    date: '2024-03-15',
    guests: 2,
    totalPrice: 300,
    status: 'upcoming',
    voucherUrl: '/vouchers/voucher-1.pdf'
  },
  {
    id: 2,
    tourId: 2,
    tourTitle: 'Istanbul Old City Walking Tour',
    tourImage: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800',
    date: '2024-02-20',
    guests: 1,
    totalPrice: 45,
    status: 'completed',
    voucherUrl: '/vouchers/voucher-2.pdf'
  }
]

// API functions
export const api = {
  // Tours
  async getTours(params = {}) {
    await delay(600)
    let tours = [...mockTours]

    // Filter by category
    if (params.category) {
      tours = tours.filter(t => t.category === params.category)
    }

    // Filter by city
    if (params.city) {
      tours = tours.filter(t => 
        t.city.toLowerCase().includes(params.city.toLowerCase())
      )
    }

    // Filter by price range
    if (params.minPrice) {
      tours = tours.filter(t => t.price >= params.minPrice)
    }
    if (params.maxPrice) {
      tours = tours.filter(t => t.price <= params.maxPrice)
    }

    // Sort
    if (params.sortBy === 'price_asc') {
      tours.sort((a, b) => a.price - b.price)
    } else if (params.sortBy === 'price_desc') {
      tours.sort((a, b) => b.price - a.price)
    } else if (params.sortBy === 'rating') {
      tours.sort((a, b) => b.rating - a.rating)
    }

    return {
      data: tours,
      total: tours.length,
      page: params.page || 1,
      limit: params.limit || 20
    }
  },

  async getTour(id) {
    await delay(400)
    const tour = mockTours.find(t => t.id === parseInt(id))
    if (!tour) {
      throw new Error('Tour not found')
    }
    return { data: tour }
  },

  async getPopularDestinations() {
    await delay(300)
    return {
      data: [
        { id: 1, name: 'Cappadocia', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400', tourCount: 45 },
        { id: 2, name: 'Istanbul', image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=400', tourCount: 120 },
        { id: 3, name: 'Pamukkale', image: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400', tourCount: 28 },
        { id: 4, name: 'Antalya', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400', tourCount: 67 },
        { id: 5, name: 'Ephesus', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400', tourCount: 34 }
      ]
    }
  },

  // Bookings
  async getBookings() {
    await delay(500)
    return { data: mockBookings }
  },

  async createBooking(bookingData) {
    await delay(800)
    const newBooking = {
      id: Date.now(),
      ...bookingData,
      status: 'upcoming',
      voucherUrl: `/vouchers/voucher-${Date.now()}.pdf`
    }
    mockBookings.push(newBooking)
    return { data: newBooking }
  },

  // Search
  async searchTours(query) {
    await delay(500)
    const results = mockTours.filter(tour =>
      tour.title.toLowerCase().includes(query.toLowerCase()) ||
      tour.city.toLowerCase().includes(query.toLowerCase()) ||
      tour.country.toLowerCase().includes(query.toLowerCase())
    )
    return { data: results }
  }
}

export default api

