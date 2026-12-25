export type Gate = 'language' | 'phone' | 'sms' | 'notifications' | 'signedOut' | 'blocked' | 'upgrade' | 'app'
export type Role = 'client' | 'driver' | 'courier' | 'cargo' | 'partner'
export type Tab = 'history' | 'map' | 'taxi' | 'marketplace' | 'profile'
export type LanguageCode = 'uz' | 'ru' | 'en'
export type ApiMode = 'mock' | 'live'

export type Route =
  | 'superHome'
  | 'search'
  | 'allServices'
  | 'notifications'
  | 'orders'
  | 'settings'
  | 'taxiBooking'
  | 'taxiDestination'
  | 'taxiSearching'
  | 'taxiFound'
  | 'taxiWaitFree'
  | 'taxiWaitPaid'
  | 'taxiLive'
  | 'taxiComplete'
  | 'taxiTimeout'
  | 'taxiOutOfZone'
  | 'taxiCancel'
  | 'taxiDriverCancelled'
  | 'taxiNoConnection'
  | 'taxiNoLocation'
  | 'taxiPin'
  | 'taxiSearchError'
  | 'taxiPriceChanged'
  | 'taxiChat'
  | 'taxiSOS'
  | 'taxiStop'
  | 'taxiReceipt'
  | 'taxiExtras'
  | 'deliveryForm'
  | 'deliveryCode'
  | 'deliveryTrack'
  | 'deliveryErrors'
  | 'restaurants'
  | 'nationalFood'
  | 'restaurant'
  | 'itemCustomize'
  | 'pharmacy'
  | 'pharmacyFilter'
  | 'medicineDetail'
  | 'groceries'
  | 'household'
  | 'productDetail'
  | 'cart'
  | 'checkout'
  | 'confirmed'
  | 'tracking'
  | 'rate'
  | 'cargo'
  | 'cargoOffers'
  | 'cargoConfirmed'
  | 'cargoTracking'
  | 'peregon'
  | 'peregonCar'
  | 'peregonFound'
  | 'peregonRide'
  | 'intercity'
  | 'intercityOffer'
  | 'intercityWaiting'
  | 'intercityCounter'
  | 'intercityBooked'
  | 'intercityPublish'
  | 'intercityRequests'
  | 'partners'
  | 'partnerDetail'
  | 'partnerBooking'
  | 'partnerBooked'
  | 'catalog'
  | 'paymentMethods'
  | 'savedAddresses'
  | 'favoriteStores'
  | 'help'
  | 'language'

export type HistoryFilter = 'Hammasi' | 'Taksi' | 'Xaridlar'
export type PaymentMethod = 'cash' | 'card'
export type RideStatus =
  | 'idle'
  | 'searching'
  | 'driver_arriving'
  | 'driver_arrived'
  | 'in_progress'
  | 'finished'
  | 'canceled'
  | 'timeout'

export type Place = {
  id: string
  title: string
  subtitle: string
  km: string
}

export type Tariff = {
  id: string
  name: string
  price: number
  eta: string
  seats: number
  hint: string
  car: string
}

export type SavedPlace = {
  id: string
  label: string
  title: string
}

export type Product = {
  id: string
  name: string
  subtitle: string
  price: number
  oldPrice?: number
  store: string
  category: string
  prescription?: boolean
}

export type CartLine = {
  id: string
  product: Product
  qty: number
}

export type HistoryItem = {
  id: string
  title: string
  subtitle: string
  amount: number
  status: string
  group: string
  filter: Exclude<HistoryFilter, 'Hammasi'>
}

export type Restaurant = {
  id: string
  name: string
  meta: string
  eta: string
  fee: string
}

export type Dish = {
  id: string
  name: string
  subtitle: string
  price: number
}

export type Notice = {
  id: string
  title: string
  body: string
  time: string
  group: string
}

export type CargoOffer = {
  id: string
  vehicle: string
  capacity: string
  carrier: string
  rating: string
  price: number
}

export type IntercityTrip = {
  id: string
  driver: string
  rating: string
  car: string
  tags: string[]
  depart: string
  arrive: string
  duration: string
  price: number
}

export type Partner = {
  id: string
  name: string
  meta: string
  priceFrom: number
}

export type ChatMessage = {
  id: string
  mine: boolean
  text: string
}

export type Profile = {
  id: string
  fullName: string
  phone: string
  points: number
  tier: string
}

export type Session = {
  accessToken: string
  refreshToken: string
  profile: Profile
}

export type Ride = {
  id: string
  status: RideStatus
  tariff: Tariff
  pickup: string
  destination: string
  payment: PaymentMethod
  price: number
  driverName: string
  driverRating: string
  car: string
  plate: string
  etaMin: number
}

export type MarketOrder = {
  id: string
  total: number
  status: string
}

export type Category = {
  id: string
  title: string
  subtitle: string
  route: Route
}
