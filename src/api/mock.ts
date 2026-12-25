import {
  allProducts,
  cargoOffers,
  grocery,
  historySeed,
  household,
  notices,
  partners,
  pharmacy,
  places,
  restaurants,
  tariffs,
  trips,
} from '../data/seed'
import type { Product, Ride, Session } from '../domain/types'
import type { CreateOrderInput, CreateRideInput, DriveuzApi } from './contract'
import { ApiError } from './errors'

const wait = (ms = 280) => new Promise((resolve) => window.setTimeout(resolve, ms))

const profile = {
  id: 'u-eldor',
  fullName: 'Eldor Komilov',
  phone: '+998901234567',
  points: 2450,
  tier: 'Gold',
}

let activeRide: Ride | null = null

function productsFor(category?: string): Product[] {
  if (!category) return allProducts
  if (category === 'grocery') return grocery
  if (category === 'pharmacy') return pharmacy
  return household
}

export const mockApi: DriveuzApi = {
  async requestOtp({ phone }) {
    await wait()
    if (phone.replace(/\D/g, '').length !== 12) {
      throw new ApiError('Telefon raqami notoʻgʻri', 422, 'invalid_phone')
    }
    return { expiresIn: 45 }
  },

  async verifyOtp({ phone, code }) {
    await wait()
    if (code === '000000') throw new ApiError('Kod notoʻgʻri', 401, 'invalid_code')
    if (code === '111111') throw new ApiError('Kod muddati tugadi', 401, 'expired_code')
    if (code === '999999') throw new ApiError('Hisob bloklangan', 403, 'blocked')
    if (code !== '123456') throw new ApiError('Kod notoʻgʻri', 401, 'invalid_code')
    const session: Session = {
      accessToken: `mock.${phone}`,
      refreshToken: `refresh.${phone}`,
      profile: { ...profile, phone },
    }
    return session
  },

  async getProfile() {
    await wait(120)
    return profile
  },

  async searchPlaces(query) {
    await wait(120)
    const needle = query.trim().toLowerCase()
    if (!needle) return places
    return places.filter((place) => `${place.title} ${place.subtitle}`.toLowerCase().includes(needle))
  },

  async getTariffs() {
    await wait(80)
    return tariffs
  },

  async createRide(_token, input: CreateRideInput) {
    await wait(400)
    const tariff = tariffs.find((item) => item.id === input.tariffId) ?? tariffs[1]
    activeRide = {
      id: `ride-${Date.now()}`,
      status: 'searching',
      tariff,
      pickup: input.pickup,
      destination: input.destination,
      payment: input.payment,
      price: tariff.price,
      driverName: 'Sherzod',
      driverRating: '4.92',
      car: 'Chevrolet Cobalt · Oq',
      plate: '01 777 BA',
      etaMin: 3,
    }
    return activeRide
  },

  async getRide(_token, rideId) {
    await wait(160)
    if (!activeRide || activeRide.id !== rideId) throw new ApiError('Safar topilmadi', 404, 'ride_not_found')
    if (activeRide.status === 'searching') {
      activeRide = { ...activeRide, status: 'driver_arriving' }
    }
    return activeRide
  },

  async cancelRide(_token, rideId) {
    await wait(160)
    if (!activeRide || activeRide.id !== rideId) throw new ApiError('Safar topilmadi', 404, 'ride_not_found')
    activeRide = { ...activeRide, status: 'canceled' }
    return activeRide
  },

  async getHistory() {
    await wait(120)
    return historySeed
  },

  async getNotifications() {
    await wait(80)
    return notices
  },

  async getRestaurants() {
    await wait(80)
    return restaurants
  },

  async getProducts(category) {
    await wait(80)
    return productsFor(category)
  },

  async createOrder(_token, input: CreateOrderInput) {
    await wait(320)
    if (input.items.length === 0) throw new ApiError('Savat boʻsh', 422, 'empty_cart')
    const total = input.items.reduce((sum, line) => sum + line.product.price * line.qty, 0) + 3000
    return { id: `ord-${Date.now()}`, total, status: 'accepted' }
  },

  async getCargoOffers() {
    await wait(80)
    return cargoOffers
  },

  async getTrips() {
    await wait(80)
    return trips
  },

  async getPartners() {
    await wait(80)
    return partners
  },
}
