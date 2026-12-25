import type { Route } from '../domain/types'
import {
  CartScreen,
  CheckoutScreen,
  ConfirmedScreen,
  GroceryScreen,
  HouseholdScreen,
  ItemCustomize,
  PharmacyFilter,
  PharmacyScreen,
  ProductDetail,
  RateScreen,
  RestaurantDetail,
  Restaurants,
  SearchScreen,
  TrackingScreen,
} from './MarketScreens'
import { SuperHome } from './HomeScreens'
import {
  AllServices,
  CargoConfirmed,
  CargoOffers,
  CargoScreen,
  CargoTracking,
  CatalogScreen,
  DeliveryCode,
  DeliveryErrors,
  DeliveryForm,
  DeliveryTrack,
  FavoriteStores,
  HelpScreen,
  IntercityBooked,
  IntercityCounter,
  IntercityOffer,
  IntercityPublish,
  IntercityRequests,
  IntercityScreen,
  IntercityWaiting,
  LanguageSettings,
  NotificationsScreen,
  OrdersScreen,
  PartnerBooked,
  PartnerBooking,
  PartnerDetail,
  PartnersScreen,
  PaymentMethods,
  PeregonCar,
  PeregonFound,
  PeregonRide,
  PeregonScreen,
  SavedAddresses,
  SettingsScreen,
} from './ServiceScreens'
import {
  SimpleTaxiState,
  TaxiBooking,
  TaxiCancel,
  TaxiChat,
  TaxiComplete,
  TaxiDestination,
  TaxiExtras,
  TaxiFound,
  TaxiLive,
  TaxiSearching,
  TaxiSOS,
  TaxiWait,
} from './TaxiScreens'
import { AppBar, PrimaryButton, Screen } from '../ui/kit'
import { useStore } from '../store/AppStore'
import { money } from '../format'

function TaxiReceipt() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Chek" />
      <p>{store.pickup} → {store.destination}</p>
      <p>{store.tariff.name}</p>
      <strong>{money(store.ride?.price ?? store.tariff.price)}</strong>
      <PrimaryButton onClick={store.home}>Bosh sahifa</PrimaryButton>
    </Screen>
  )
}

function TaxiStop() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Toʻxtash" />
      <p>Chilonzor 12-mavze qoʻshildi</p>
      <PrimaryButton onClick={store.back}>Saqlash</PrimaryButton>
    </Screen>
  )
}

function TaxiPin() {
  return (
    <Screen>
      <AppBar title="PIN" />
      <div className="code">{['7', '2', '4', '1'].map((digit) => <span key={digit}>{digit}</span>)}</div>
      <p className="muted">Haydovchiga shu kodni ayting</p>
    </Screen>
  )
}

export function RouteScreen({ route }: { route: Route }) {
  switch (route) {
    case 'superHome':
      return <SuperHome />
    case 'search':
      return <SearchScreen />
    case 'allServices':
      return <AllServices />
    case 'notifications':
      return <NotificationsScreen />
    case 'orders':
      return <OrdersScreen />
    case 'settings':
      return <SettingsScreen />
    case 'taxiBooking':
      return <TaxiBooking />
    case 'taxiDestination':
      return <TaxiDestination />
    case 'taxiSearching':
      return <TaxiSearching />
    case 'taxiFound':
      return <TaxiFound />
    case 'taxiWaitFree':
      return <TaxiWait paid={false} />
    case 'taxiWaitPaid':
      return <TaxiWait paid />
    case 'taxiLive':
      return <TaxiLive />
    case 'taxiComplete':
      return <TaxiComplete />
    case 'taxiTimeout':
      return <SimpleTaxiState title="Haydovchi topilmadi" text="Qayta urinib koʻring yoki tarifni oʻzgartiring." />
    case 'taxiOutOfZone':
      return <SimpleTaxiState title="Hududdan tashqari" text="Bu manzil xizmat zonasida emas." />
    case 'taxiCancel':
      return <TaxiCancel />
    case 'taxiDriverCancelled':
      return <SimpleTaxiState title="Haydovchi bekor qildi" text="Yangi mashina qidiriladi." />
    case 'taxiNoConnection':
      return <SimpleTaxiState title="Aloqa yoʻq" text="Internetni tekshiring." />
    case 'taxiNoLocation':
      return <SimpleTaxiState title="Lokatsiya yoʻq" text="Joylashuv ruxsatini yoqing." />
    case 'taxiPin':
      return <TaxiPin />
    case 'taxiSearchError':
      return <SimpleTaxiState title="Qidiruv xatosi" text="Server javob bermadi." />
    case 'taxiPriceChanged':
      return <SimpleTaxiState title="Narx oʻzgardi" text="Yangi narxni tasdiqlang." action="Qabul qilish" />
    case 'taxiChat':
      return <TaxiChat />
    case 'taxiSOS':
      return <TaxiSOS />
    case 'taxiStop':
      return <TaxiStop />
    case 'taxiReceipt':
      return <TaxiReceipt />
    case 'taxiExtras':
      return <TaxiExtras />
    case 'deliveryForm':
      return <DeliveryForm />
    case 'deliveryCode':
      return <DeliveryCode />
    case 'deliveryTrack':
      return <DeliveryTrack />
    case 'deliveryErrors':
      return <DeliveryErrors />
    case 'restaurants':
      return <Restaurants />
    case 'nationalFood':
      return <Restaurants national />
    case 'restaurant':
      return <RestaurantDetail />
    case 'itemCustomize':
      return <ItemCustomize />
    case 'pharmacy':
      return <PharmacyScreen />
    case 'pharmacyFilter':
      return <PharmacyFilter />
    case 'medicineDetail':
      return <ProductDetail medicine />
    case 'groceries':
      return <GroceryScreen />
    case 'household':
      return <HouseholdScreen />
    case 'productDetail':
      return <ProductDetail />
    case 'cart':
      return <CartScreen />
    case 'checkout':
      return <CheckoutScreen />
    case 'confirmed':
      return <ConfirmedScreen />
    case 'tracking':
      return <TrackingScreen />
    case 'rate':
      return <RateScreen />
    case 'cargo':
      return <CargoScreen />
    case 'cargoOffers':
      return <CargoOffers />
    case 'cargoConfirmed':
      return <CargoConfirmed />
    case 'cargoTracking':
      return <CargoTracking />
    case 'peregon':
      return <PeregonScreen />
    case 'peregonCar':
      return <PeregonCar />
    case 'peregonFound':
      return <PeregonFound />
    case 'peregonRide':
      return <PeregonRide />
    case 'intercity':
      return <IntercityScreen />
    case 'intercityOffer':
      return <IntercityOffer />
    case 'intercityWaiting':
      return <IntercityWaiting />
    case 'intercityCounter':
      return <IntercityCounter />
    case 'intercityBooked':
      return <IntercityBooked />
    case 'intercityPublish':
      return <IntercityPublish />
    case 'intercityRequests':
      return <IntercityRequests />
    case 'partners':
      return <PartnersScreen />
    case 'partnerDetail':
      return <PartnerDetail />
    case 'partnerBooking':
      return <PartnerBooking />
    case 'partnerBooked':
      return <PartnerBooked />
    case 'catalog':
      return <CatalogScreen />
    case 'paymentMethods':
      return <PaymentMethods />
    case 'savedAddresses':
      return <SavedAddresses />
    case 'favoriteStores':
      return <FavoriteStores />
    case 'help':
      return <HelpScreen />
    case 'language':
      return <LanguageSettings />
  }
}
