import type { DriveuzApi } from './contract'
import { http } from './http'

export function createLiveApi(getToken: () => string | null, getLanguage: () => string): DriveuzApi {
  const auth = () => ({ token: getToken(), language: getLanguage() })

  return {
    requestOtp: (input) => http('/v1/auth/otp/request', { method: 'POST', body: input, ...auth() }),
    verifyOtp: (input) => http('/v1/auth/otp/verify', { method: 'POST', body: input, ...auth() }),
    getProfile: (token) => http('/v1/me', { token, language: getLanguage() }),
    searchPlaces: (query) => http(`/v1/places?q=${encodeURIComponent(query)}`, auth()),
    getTariffs: () => http('/v1/tariffs', auth()),
    createRide: (token, input) => http('/v1/rides', { method: 'POST', body: input, token, language: getLanguage() }),
    getRide: (token, rideId) => http(`/v1/rides/${rideId}`, { token, language: getLanguage() }),
    cancelRide: (token, rideId, reason) =>
      http(`/v1/rides/${rideId}/cancel`, { method: 'POST', body: { reason }, token, language: getLanguage() }),
    getHistory: (token) => http('/v1/history', { token, language: getLanguage() }),
    getNotifications: (token) => http('/v1/notifications', { token, language: getLanguage() }),
    getRestaurants: () => http('/v1/restaurants', auth()),
    getProducts: (category) => http(`/v1/products${category ? `?category=${encodeURIComponent(category)}` : ''}`, auth()),
    createOrder: (token, input) => http('/v1/orders', { method: 'POST', body: input, token, language: getLanguage() }),
    getCargoOffers: () => http('/v1/cargo/offers', auth()),
    getTrips: () => http('/v1/intercity/trips', auth()),
    getPartners: () => http('/v1/partners', auth()),
  }
}
