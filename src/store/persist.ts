import { dishes, grocery, tariffs } from '../data/seed'
import type {
  CartLine,
  ChatMessage,
  Dish,
  Gate,
  HistoryFilter,
  HistoryItem,
  LanguageCode,
  Notice,
  PaymentMethod,
  Product,
  Profile,
  Ride,
  Role,
  Route,
  Tab,
  Tariff,
} from '../domain/types'

const STORAGE_KEY = 'driveuz.app.v1'
const MAP_KEY = 'driveuz.map.v1'
const ROLE_KEY = 'driveuz.role.v1'

const gates: Gate[] = ['language', 'phone', 'sms', 'notifications', 'signedOut', 'blocked', 'upgrade', 'app']
const roles: Role[] = ['client', 'driver', 'courier', 'cargo', 'partner']
const tabs: Tab[] = ['history', 'map', 'taxi', 'marketplace', 'profile']
const languages: LanguageCode[] = ['uz', 'ru', 'en']
const filters: HistoryFilter[] = ['Hammasi', 'Taksi', 'Xaridlar']
const payments: PaymentMethod[] = ['cash', 'card']
const routes: Route[] = [
  'superHome', 'search', 'allServices', 'notifications', 'orders', 'settings',
  'taxiBooking', 'taxiDestination', 'taxiSearching', 'taxiFound', 'taxiWaitFree', 'taxiWaitPaid',
  'taxiLive', 'taxiComplete', 'taxiTimeout', 'taxiOutOfZone', 'taxiCancel', 'taxiDriverCancelled',
  'taxiNoConnection', 'taxiNoLocation', 'taxiPin', 'taxiSearchError', 'taxiPriceChanged', 'taxiChat',
  'taxiSOS', 'taxiStop', 'taxiReceipt', 'taxiExtras', 'deliveryForm', 'deliveryCode', 'deliveryTrack',
  'deliveryErrors', 'restaurants', 'nationalFood', 'restaurant', 'itemCustomize', 'pharmacy',
  'pharmacyFilter', 'medicineDetail', 'groceries', 'household', 'productDetail', 'cart', 'checkout',
  'confirmed', 'tracking', 'rate', 'cargo', 'cargoOffers', 'cargoConfirmed', 'cargoTracking',
  'peregon', 'peregonCar', 'peregonFound', 'peregonRide', 'intercity', 'intercityOffer',
  'intercityWaiting', 'intercityCounter', 'intercityBooked', 'intercityPublish', 'intercityRequests',
  'partners', 'partnerDetail', 'partnerBooking', 'partnerBooked', 'catalog', 'paymentMethods',
  'savedAddresses', 'favoriteStores', 'help', 'language',
]
const driverPhases = ['idle', 'offer', 'pickup', 'trip', 'cash'] as const

export type PersistedAppState = {
  gate: Gate
  role: Role
  tab: Tab
  stack: Route[]
  dark: boolean
  language: LanguageCode
  phoneDigits: string
  token: string | null
  profile: Profile | null
  destination: string
  tariff: Tariff
  payment: PaymentMethod
  extras: string[]
  ride: Ride | null
  cart: CartLine[]
  history: HistoryItem[]
  notices: Notice[]
  historyFilter: HistoryFilter
  rating: number
  chat: ChatMessage[]
  selectedProduct: Product
  selectedDish: Dish
  offerPrice: number
}

export type PersistedMapState = {
  filter: string
  query: string
  selectedId: string
}

export type DriverPhase = (typeof driverPhases)[number]

export type PersistedRoleState = {
  driverStep: number
  driverOnline: boolean
  driverPhase: DriverPhase
  courierTaken: boolean
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isOneOf<T extends string>(value: unknown, allowed: readonly T[]): value is T {
  return typeof value === 'string' && (allowed as readonly string[]).includes(value)
}

function readJson(key: string): unknown {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as unknown) : null
  } catch {
    return null
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Private mode or quota errors should not break the app.
  }
}

function asProfile(value: unknown): Profile | null {
  if (!isRecord(value)) return null
  if (typeof value.id !== 'string' || typeof value.fullName !== 'string' || typeof value.phone !== 'string') return null
  if (typeof value.points !== 'number' || typeof value.tier !== 'string') return null
  return {
    id: value.id,
    fullName: value.fullName,
    phone: value.phone,
    points: value.points,
    tier: value.tier,
  }
}

function asTariff(value: unknown): Tariff {
  if (!isRecord(value) || typeof value.id !== 'string') return tariffs[1]
  return tariffs.find((item) => item.id === value.id) ?? tariffs[1] ?? tariffs[0]
}

export function loadAppState(): PersistedAppState | null {
  const value = readJson(STORAGE_KEY)
  if (!isRecord(value)) return null
  if (!isOneOf(value.gate, gates) || !isOneOf(value.role, roles) || !isOneOf(value.tab, tabs)) return null
  if (!isOneOf(value.language, languages) || !isOneOf(value.historyFilter, filters) || !isOneOf(value.payment, payments)) {
    return null
  }

  const token = typeof value.token === 'string' ? value.token : null
  const profile = asProfile(value.profile)
  let gate = value.gate
  if ((gate === 'app' || gate === 'notifications') && (!token || !profile)) {
    gate = 'phone'
  }

  return {
    gate,
    role: value.role,
    tab: value.tab,
    stack: Array.isArray(value.stack) ? value.stack.filter((item): item is Route => isOneOf(item, routes)) : [],
    dark: value.dark === true,
    language: value.language,
    phoneDigits: typeof value.phoneDigits === 'string' ? value.phoneDigits : '',
    token,
    profile,
    destination: typeof value.destination === 'string' ? value.destination : 'Toshkent City Mall',
    tariff: asTariff(value.tariff),
    payment: value.payment,
    extras: Array.isArray(value.extras) ? value.extras.filter((item): item is string => typeof item === 'string') : [],
    ride: isRecord(value.ride) ? (value.ride as Ride) : null,
    cart: Array.isArray(value.cart) ? (value.cart as CartLine[]) : [],
    history: Array.isArray(value.history) ? (value.history as HistoryItem[]) : [],
    notices: Array.isArray(value.notices) ? (value.notices as Notice[]) : [],
    historyFilter: value.historyFilter,
    rating: typeof value.rating === 'number' ? value.rating : 5,
    chat: Array.isArray(value.chat) ? (value.chat as ChatMessage[]) : [],
    selectedProduct: isRecord(value.selectedProduct) ? (value.selectedProduct as Product) : grocery[0],
    selectedDish: isRecord(value.selectedDish) ? (value.selectedDish as Dish) : dishes[0],
    offerPrice: typeof value.offerPrice === 'number' ? value.offerPrice : 30000,
  }
}

export function saveAppState(state: PersistedAppState): void {
  writeJson(STORAGE_KEY, state)
}

export function loadMapState(): PersistedMapState | null {
  const value = readJson(MAP_KEY)
  if (!isRecord(value)) return null
  return {
    filter: typeof value.filter === 'string' ? value.filter : 'Magazinlar',
    query: typeof value.query === 'string' ? value.query : '',
    selectedId: typeof value.selectedId === 'string' ? value.selectedId : '',
  }
}

export function saveMapState(state: PersistedMapState): void {
  writeJson(MAP_KEY, state)
}

export function loadRoleState(): PersistedRoleState | null {
  const value = readJson(ROLE_KEY)
  if (!isRecord(value)) return null
  return {
    driverStep: typeof value.driverStep === 'number' && value.driverStep >= 1 ? value.driverStep : 1,
    driverOnline: value.driverOnline === true,
    driverPhase: isOneOf(value.driverPhase, driverPhases) ? value.driverPhase : 'idle',
    courierTaken: value.courierTaken === true,
  }
}

export function saveRoleState(state: PersistedRoleState): void {
  writeJson(ROLE_KEY, state)
}
