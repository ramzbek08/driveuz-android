import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { api, setApiSession, toErrorMessage } from '../api'
import { dishes, grocery, tariffs } from '../data/seed'
import { loadAppState, saveAppState } from './persist'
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

type Store = {
  gate: Gate
  role: Role
  tab: Tab
  stack: Route[]
  dark: boolean
  language: LanguageCode
  languageLabel: string
  phoneDigits: string
  smsCode: string
  smsError: string | null
  busy: boolean
  error: string | null
  token: string | null
  profile: Profile | null
  pickup: string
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
  chatDraft: string
  selectedProduct: Product
  selectedDish: Dish
  offerPrice: number
  setDark: (value: boolean) => void
  setLanguage: (value: LanguageCode) => void
  setPhoneDigits: (value: string) => void
  setSmsCode: (value: string) => void
  setDestination: (value: string) => void
  setTariff: (value: Tariff) => void
  setPayment: (value: PaymentMethod) => void
  toggleExtra: (value: string) => void
  setTab: (value: Tab) => void
  setHistoryFilter: (value: HistoryFilter) => void
  setRating: (value: number) => void
  setChatDraft: (value: string) => void
  setSelectedProduct: (value: Product) => void
  setSelectedDish: (value: Dish) => void
  setOfferPrice: (value: number) => void
  pickLanguage: (value: LanguageCode) => void
  submitPhone: () => Promise<void>
  submitSms: () => Promise<void>
  finishNotifications: () => void
  logout: () => void
  switchRole: (role: Role) => void
  open: (route: Route) => void
  back: () => void
  home: () => void
  addToCart: (product: Product) => void
  changeQty: (id: string, delta: number) => void
  clearCart: () => void
  qty: (id: string) => number
  cartCount: number
  cartTotal: number
  sendChat: () => void
  startRide: () => Promise<void>
  advanceRide: (status: Ride['status']) => void
  cancelRide: (reason: string) => Promise<void>
  placeOrder: () => Promise<void>
}

const StoreContext = createContext<Store | null>(null)

const languageLabels: Record<LanguageCode, string> = {
  uz: 'Oʻzbekcha',
  ru: 'Русский',
  en: 'English',
}

const defaultChat: ChatMessage[] = [
  { id: 'm1', mine: false, text: 'Yetib keldim, bozor darvozasidaman' },
  { id: 'm2', mine: true, text: '2 daqiqada chiqaman' },
]

export function StoreProvider({ children }: { children: ReactNode }) {
  const [boot] = useState(() => {
    const state = loadAppState()
    if (state?.token) setApiSession(state.token, state.language)
    return state
  })

  const [gate, setGate] = useState<Gate>(boot?.gate ?? 'language')
  const [role, setRole] = useState<Role>(boot?.role ?? 'client')
  const [tab, setTab] = useState<Tab>(boot?.tab ?? 'taxi')
  const [stack, setStack] = useState<Route[]>(boot?.stack ?? [])
  const [dark, setDark] = useState(boot?.dark ?? false)
  const [language, setLanguage] = useState<LanguageCode>(boot?.language ?? 'uz')
  const [phoneDigits, setPhoneDigits] = useState(boot?.phoneDigits ?? '')
  const [smsCode, setSmsCode] = useState('')
  const [smsError, setSmsError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [token, setToken] = useState<string | null>(boot?.token ?? null)
  const [profile, setProfile] = useState<Profile | null>(boot?.profile ?? null)
  const [pickup] = useState('Mustaqillik koʻchasi, 15')
  const [destination, setDestination] = useState(boot?.destination ?? 'Toshkent City Mall')
  const [tariff, setTariff] = useState<Tariff>(boot?.tariff ?? tariffs[1])
  const [payment, setPayment] = useState<PaymentMethod>(boot?.payment ?? 'cash')
  const [extras, setExtras] = useState<string[]>(boot?.extras ?? [])
  const [ride, setRide] = useState<Ride | null>(boot?.ride ?? null)
  const [cart, setCart] = useState<CartLine[]>(boot?.cart ?? [])
  const [history, setHistory] = useState<HistoryItem[]>(boot?.history ?? [])
  const [notices, setNotices] = useState<Notice[]>(boot?.notices ?? [])
  const [historyFilter, setHistoryFilter] = useState<HistoryFilter>(boot?.historyFilter ?? 'Hammasi')
  const [rating, setRating] = useState(boot?.rating ?? 5)
  const [chat, setChat] = useState<ChatMessage[]>(boot?.chat?.length ? boot.chat : defaultChat)
  const [chatDraft, setChatDraft] = useState('')
  const [selectedProduct, setSelectedProduct] = useState<Product>(boot?.selectedProduct ?? grocery[0])
  const [selectedDish, setSelectedDish] = useState<Dish>(boot?.selectedDish ?? dishes[0])
  const [offerPrice, setOfferPrice] = useState(boot?.offerPrice ?? 30000)

  const cartCount = cart.reduce((sum, line) => sum + line.qty, 0)
  const cartTotal = cart.reduce((sum, line) => sum + line.product.price * line.qty, 0)

  useEffect(() => {
    saveAppState({
      gate,
      role,
      tab,
      stack,
      dark,
      language,
      phoneDigits,
      token,
      profile,
      destination,
      tariff,
      payment,
      extras,
      ride,
      cart,
      history,
      notices,
      historyFilter,
      rating,
      chat,
      selectedProduct,
      selectedDish,
      offerPrice,
    })
  }, [
    gate,
    role,
    tab,
    stack,
    dark,
    language,
    phoneDigits,
    token,
    profile,
    destination,
    tariff,
    payment,
    extras,
    ride,
    cart,
    history,
    notices,
    historyFilter,
    rating,
    chat,
    selectedProduct,
    selectedDish,
    offerPrice,
  ])

  const run = async (work: () => Promise<void>) => {
    setBusy(true)
    setError(null)
    try {
      await work()
    } catch (caught) {
      setError(toErrorMessage(caught))
      throw caught
    } finally {
      setBusy(false)
    }
  }

  const value = useMemo<Store>(
    () => ({
      gate,
      role,
      tab,
      stack,
      dark,
      language,
      languageLabel: languageLabels[language],
      phoneDigits,
      smsCode,
      smsError,
      busy,
      error,
      token,
      profile,
      pickup,
      destination,
      tariff,
      payment,
      extras,
      ride,
      cart,
      history,
      notices,
      historyFilter,
      rating,
      chat,
      chatDraft,
      selectedProduct,
      selectedDish,
      offerPrice,
      setDark,
      setLanguage,
      setPhoneDigits,
      setSmsCode,
      setDestination,
      setTariff,
      setPayment,
      toggleExtra: (item) =>
        setExtras((current) => (current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item])),
      setTab,
      setHistoryFilter,
      setRating,
      setChatDraft,
      setSelectedProduct,
      setSelectedDish,
      setOfferPrice,
      pickLanguage: (next) => {
        setLanguage(next)
        setApiSession(token, next)
        setGate('phone')
      },
      submitPhone: async () => {
        if (phoneDigits.replace(/\D/g, '').length !== 9) return
        await run(async () => {
          await api.requestOtp({ phone: `998${phoneDigits}` })
          setSmsCode('')
          setSmsError(null)
          setGate('sms')
        })
      },
      submitSms: async () => {
        try {
          await run(async () => {
            const session = await api.verifyOtp({ phone: `998${phoneDigits}`, code: smsCode })
            setToken(session.accessToken)
            setProfile(session.profile)
            setApiSession(session.accessToken, language)
            const [nextHistory, nextNotices] = await Promise.all([
              api.getHistory(session.accessToken),
              api.getNotifications(session.accessToken),
            ])
            setHistory(nextHistory)
            setNotices(nextNotices)
            setGate('notifications')
          })
        } catch (caught) {
          const message = toErrorMessage(caught)
          setSmsError(message)
          if (message.includes('blok')) setGate('blocked')
        }
      },
      finishNotifications: () => setGate('app'),
      logout: () => {
        setToken(null)
        setProfile(null)
        setApiSession(null, language)
        setStack([])
        setRide(null)
        setCart([])
        setGate('signedOut')
      },
      switchRole: (next) => {
        setRole(next)
        setStack([])
        setTab('taxi')
      },
      open: (route) => setStack((current) => [...current, route]),
      back: () => setStack((current) => current.slice(0, -1)),
      home: () => setStack([]),
      addToCart: (product) => {
        setCart((current) => {
          const found = current.find((line) => line.id === product.id)
          if (found) {
            return current.map((line) => (line.id === product.id ? { ...line, qty: line.qty + 1 } : line))
          }
          return [...current, { id: product.id, product, qty: 1 }]
        })
      },
      changeQty: (id, delta) => {
        setCart((current) =>
          current
            .map((line) => (line.id === id ? { ...line, qty: line.qty + delta } : line))
            .filter((line) => line.qty > 0),
        )
      },
      clearCart: () => setCart([]),
      qty: (id) => cart.find((line) => line.id === id)?.qty ?? 0,
      cartCount,
      cartTotal,
      sendChat: () => {
        const text = chatDraft.trim()
        if (!text) return
        setChat((current) => [...current, { id: crypto.randomUUID(), mine: true, text }])
        setChatDraft('')
      },
      startRide: async () => {
        if (!token) return
        await run(async () => {
          const created = await api.createRide(token, {
            pickup,
            destination,
            tariffId: tariff.id,
            payment,
            extras,
          })
          setRide(created)
          setStack((current) => [...current, 'taxiSearching'])
          window.setTimeout(() => {
            setRide((current) => (current ? { ...current, status: 'driver_arriving' } : current))
            setStack((current) => {
              if (current[current.length - 1] !== 'taxiSearching') return current
              return [...current.slice(0, -1), 'taxiFound']
            })
          }, 1800)
        })
      },
      advanceRide: (status) => setRide((current) => (current ? { ...current, status } : current)),
      cancelRide: async (reason) => {
        if (!token || !ride) {
          setStack([])
          return
        }
        await run(async () => {
          await api.cancelRide(token, ride.id, reason)
          setRide(null)
          setStack([])
        })
      },
      placeOrder: async () => {
        if (!token) return
        await run(async () => {
          await api.createOrder(token, { items: cart, address: pickup, payment })
          setCart([])
          setStack((current) => [...current.filter((route) => route !== 'checkout' && route !== 'cart'), 'confirmed'])
        })
      },
    }),
    [
      gate,
      role,
      tab,
      stack,
      dark,
      language,
      phoneDigits,
      smsCode,
      smsError,
      busy,
      error,
      token,
      profile,
      pickup,
      destination,
      tariff,
      payment,
      extras,
      ride,
      cart,
      history,
      notices,
      historyFilter,
      rating,
      chat,
      chatDraft,
      selectedProduct,
      selectedDish,
      offerPrice,
      cartCount,
      cartTotal,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore(): Store {
  const store = useContext(StoreContext)
  if (!store) throw new Error('Store missing')
  return store
}
