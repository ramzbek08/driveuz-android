import { apiConfig, isMockMode } from './api'
import {
  BlockedScreen,
  LanguageScreen,
  NotifyScreen,
  PhoneScreen,
  SignedOutScreen,
  SmsScreen,
} from './screens/AuthScreens'
import { HistoryScreen, HomeScreen, MapScreen, MarketplaceHome, ProfileScreen } from './screens/HomeScreens'
import { CargoRole, CourierRole, DriverRole, PartnerRole } from './screens/RoleScreens'
import { RouteScreen } from './screens/RouteHost'
import { StoreProvider, useStore } from './store/AppStore'
import { TabBar } from './ui/kit'
import './index.css'

function PhoneApp() {
  const store = useStore()
  const route = store.stack[store.stack.length - 1]

  let body = null
  if (store.gate === 'language') body = <LanguageScreen />
  else if (store.gate === 'phone') body = <PhoneScreen />
  else if (store.gate === 'sms') body = <SmsScreen />
  else if (store.gate === 'notifications') body = <NotifyScreen />
  else if (store.gate === 'signedOut') body = <SignedOutScreen />
  else if (store.gate === 'blocked') body = <BlockedScreen />
  else if (store.role === 'driver') body = <DriverRole />
  else if (store.role === 'courier') body = <CourierRole />
  else if (store.role === 'cargo') body = <CargoRole />
  else if (store.role === 'partner') body = <PartnerRole />
  else if (route) body = <RouteScreen route={route} />
  else if (store.tab === 'history') body = <HistoryScreen />
  else if (store.tab === 'map') body = <MapScreen />
  else if (store.tab === 'marketplace') body = <MarketplaceHome />
  else if (store.tab === 'profile') body = <ProfileScreen />
  else body = <HomeScreen />

  const showTabs = store.gate === 'app' && store.role === 'client' && !route

  return (
    <div className={`desktop ${store.dark ? 'dark' : ''}`}>
      <aside className="side">
        <p className="eyebrow">Android</p>
        <h1>D-market</h1>
        <p>Super App Android versiyasi. Telefon Chrome’da ochiladi va bosh ekranga qo‘shiladi.</p>
        <ol>
          <li>Tilni tanlang</li>
          <li>9 xonali telefon</li>
          <li>SMS kod: 123456</li>
        </ol>
        <p className="meta">
          API: {isMockMode() ? 'mock' : 'live'} · {apiConfig.baseUrl}
        </p>
      </aside>
      <div className={`phone ${showTabs ? 'has-tabs' : ''}`}>
        <div className="status">
          <span>14:52</span>
          <span>5G</span>
        </div>
        <div className="phone-body">{body}</div>
        {showTabs ? <TabBar /> : null}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <PhoneApp />
    </StoreProvider>
  )
}
