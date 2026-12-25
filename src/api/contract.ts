import type {
  CargoOffer,
  CartLine,
  HistoryItem,
  IntercityTrip,
  MarketOrder,
  Notice,
  Partner,
  PaymentMethod,
  Place,
  Product,
  Profile,
  Restaurant,
  Ride,
  Session,
  Tariff,
} from '../domain/types'

export type OtpRequest = { phone: string }
export type OtpVerify = { phone: string; code: string }

export type CreateRideInput = {
  pickup: string
  destination: string
  tariffId: string
  payment: PaymentMethod
  extras: string[]
}

export type CreateOrderInput = {
  items: CartLine[]
  address: string
  payment: PaymentMethod
}

export type DriveuzApi = {
  requestOtp: (input: OtpRequest) => Promise<{ expiresIn: number }>
  verifyOtp: (input: OtpVerify) => Promise<Session>
  getProfile: (token: string) => Promise<Profile>
  searchPlaces: (query: string) => Promise<Place[]>
  getTariffs: () => Promise<Tariff[]>
  createRide: (token: string, input: CreateRideInput) => Promise<Ride>
  getRide: (token: string, rideId: string) => Promise<Ride>
  cancelRide: (token: string, rideId: string, reason: string) => Promise<Ride>
  getHistory: (token: string) => Promise<HistoryItem[]>
  getNotifications: (token: string) => Promise<Notice[]>
  getRestaurants: () => Promise<Restaurant[]>
  getProducts: (category?: string) => Promise<Product[]>
  createOrder: (token: string, input: CreateOrderInput) => Promise<MarketOrder>
  getCargoOffers: () => Promise<CargoOffer[]>
  getTrips: () => Promise<IntercityTrip[]>
  getPartners: () => Promise<Partner[]>
}
