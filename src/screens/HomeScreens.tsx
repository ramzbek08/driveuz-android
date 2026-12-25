import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { initials, localPhone, money, points } from '../format'
import { categories, restaurants, savedPlaces } from '../data/seed'
import { useStore } from '../store/AppStore'
import type { HistoryFilter, HistoryItem, Route } from '../domain/types'
import { Card, Chip, EmptyState, MapCanvas, Row, Screen } from '../ui/kit'
import { loadMapState, saveMapState } from '../store/persist'
import {
  IconBag,
  IconBell,
  IconBike,
  IconBox,
  IconCar,
  IconCard,
  IconClock,
  IconFood,
  IconGear,
  IconGrid,
  IconHeart,
  IconHelp,
  IconList,
  IconLogout,
  IconPill,
  IconPin,
  IconRoute,
  IconSearch,
  IconStore,
  IconTruck,
  IconWheel,
} from '../ui/icons'

export function HomeScreen() {
  const store = useStore()
  const name = store.profile?.fullName.split(' ')[0] ?? 'Eldor'
  const lastRide = store.history.find((item) => item.subtitle.startsWith('Taksi') && item.status !== 'Bekor qilindi')
  const unread = store.notices.length

  const goTo = (title: string) => {
    store.setDestination(title)
    store.open('taxiBooking')
  }

  return (
    <Screen>
      <div className="top-row">
        <div>
          <p className="muted">Xayrli kun</p>
          <h2>Salom, {name}</h2>
        </div>
        <button className="icon-btn cart-btn" onClick={() => store.open('notifications')} type="button" aria-label="Bildirishnomalar">
          <IconBell />
          {unread > 0 ? <span className="cart-count">{unread}</span> : null}
        </button>
      </div>

      <section className="ride-card">
        <div className="ride-point static">
          <span className="dot from" />
          <span>
            <small>Qayerdan</small>
            <strong>{store.pickup}</strong>
          </span>
        </div>
        <button className="ride-point" onClick={() => store.open('taxiDestination')} type="button">
          <span className="dot to" />
          <span>
            <small>Qayerga?</small>
            <strong>{store.destination || 'Manzilni tanlang'}</strong>
          </span>
        </button>
        <div className="quick-places">
          {savedPlaces.map((place) => (
            <button
              key={place.id}
              className={`chip ${store.destination === place.title ? 'on' : ''}`}
              onClick={() => goTo(place.title)}
              type="button"
            >
              {place.label}
            </button>
          ))}
        </div>
        <button className="service-hero" onClick={() => store.open('taxiBooking')} type="button">
          <IconCar size={28} />
          <span>
            <strong>Taksi chaqirish</strong>
            <small>{store.tariff.name} · {store.tariff.eta} · haydovchi yaqin</small>
          </span>
        </button>
      </section>

      {lastRide ? (
        <button
          className="repeat-ride"
          onClick={() => {
            const next = lastRide.title.split('→')[1]?.trim()
            if (next) store.setDestination(next === 'Ish' ? 'Toshkent City Boulevard' : next)
            store.open('taxiBooking')
          }}
          type="button"
        >
          <span className="row-icon"><IconClock size={18} /></span>
          <span>
            <strong>Yana chaqirish</strong>
            <small>{lastRide.title} · {money(lastRide.amount)}</small>
          </span>
        </button>
      ) : null}

      <div className="section-head">
        <h3>Xizmatlar</h3>
        <button className="text-btn" onClick={() => store.open('allServices')} type="button">Barchasi</button>
      </div>
      <div className="tiles">
        <button className="tile" onClick={() => store.open('deliveryForm')} type="button"><span><IconBox /></span>Kuryer</button>
        <button className="tile" onClick={() => store.open('restaurants')} type="button"><span><IconFood /></span>Taom</button>
        <button className="tile" onClick={() => store.setTab('marketplace')} type="button"><span><IconBag /></span>Market</button>
        <button className="tile" onClick={() => store.open('pharmacy')} type="button"><span><IconPill /></span>Dorixona</button>
        <button className="tile" onClick={() => store.open('cargo')} type="button"><span><IconTruck /></span>Yuk</button>
        <button className="tile" onClick={() => store.open('peregon')} type="button"><span><IconWheel /></span>Peregon</button>
        <button className="tile" onClick={() => store.open('intercity')} type="button"><span><IconRoute /></span>Shaharlararo</button>
        <button className="tile" onClick={() => store.open('superHome')} type="button"><span><IconGrid /></span>Super App</button>
      </div>
    </Screen>
  )
}

function historyIcon(item: HistoryItem): ReactNode {
  if (item.title.startsWith('Dorixona')) return <IconPill size={18} />
  if (item.filter === 'Xaridlar') return <IconBag size={18} />
  if (item.title.startsWith('Peregon')) return <IconWheel size={18} />
  if (item.subtitle.startsWith('Shaharlararo')) return <IconRoute size={18} />
  return <IconCar size={18} />
}

const categoryIcons: Record<string, ReactNode> = {
  grocery: <IconBag size={20} />,
  pharmacy: <IconPill size={20} />,
  tools: <IconBox size={20} />,
  restaurant: <IconFood size={20} />,
  household: <IconStore size={20} />,
  gifts: <IconHeart size={20} />,
}

type MapFilter = 'Magazinlar' | 'Choyxonalar' | 'Dorixonalar' | 'Kafe'

type MapPlace = {
  id: string
  name: string
  title: string
  meta: string
  top: string
  left?: string
  right?: string
  route: Route
}

const mapFilters: MapFilter[] = ['Magazinlar', 'Choyxonalar', 'Dorixonalar', 'Kafe']

const mapPlaces: Record<MapFilter, MapPlace[]> = {
  Magazinlar: [
    { id: 'korzinka', name: 'Korzinka', title: 'Korzinka · Chilonzor', meta: 'Supermarket · 350 m · 23:00 gacha ochiq', top: '34%', left: '10%', route: 'groceries' },
    { id: 'makro', name: 'Makro', title: 'Makro · Yunusobod', meta: 'Supermarket · 720 m · 22:00 gacha ochiq', top: '38%', right: '8%', route: 'groceries' },
    { id: 'havas', name: 'Havas', title: 'Havas · Chilonzor', meta: 'Market · 510 m · 21:00 gacha ochiq', top: '54%', left: '32%', route: 'groceries' },
  ],
  Choyxonalar: [
    { id: 'rayhon', name: 'Rayhon', title: 'Rayhon milliy taomlari', meta: 'Choyxona · 4.9 · 25–35 daq', top: '36%', left: '12%', route: 'restaurant' },
    { id: 'shashlik', name: 'Shashlik', title: 'Shashlik House', meta: 'Kabob · 1.4 km · 30–40 daq', top: '48%', right: '10%', route: 'restaurant' },
  ],
  Dorixonalar: [
    { id: 'oxy', name: 'Oxy Pharm', title: 'Oxy Pharm · 24/7', meta: 'Dorixona · 280 m · ochiq', top: '36%', left: '12%', route: 'pharmacy' },
    { id: 'dori1', name: 'Dorixona №1', title: 'Dorixona №1', meta: 'Dorixona · 640 m · 22:00 gacha', top: '50%', right: '10%', route: 'pharmacy' },
  ],
  Kafe: [
    { id: 'burger', name: 'Burger Lab', title: 'Burger Lab', meta: 'Kafe · 4.8 · 20–30 daq', top: '36%', left: '14%', route: 'restaurant' },
    { id: 'roma', name: 'Pizza Roma', title: 'Pizza Roma', meta: 'Pitsa · 2.1 km · 25–35 daq', top: '50%', right: '10%', route: 'restaurant' },
  ],
}

export function HistoryScreen() {
  const store = useStore()
  const items = store.history.filter((item) => store.historyFilter === 'Hammasi' || item.filter === store.historyFilter)
  return (
    <Screen>
      <h2>Tarix</h2>
      <p className="muted">Safarlar va xaridlar</p>
      <div className="chips">
        {(['Hammasi', 'Taksi', 'Xaridlar'] as HistoryFilter[]).map((filter) => (
          <Chip key={filter} label={filter} selected={store.historyFilter === filter} onClick={() => store.setHistoryFilter(filter)} />
        ))}
      </div>
      {items.length === 0 ? <EmptyState title="Tarix boʻsh" text="Birinchi buyurtmadan keyin shu yerda chiqadi." /> : null}
      {['BUGUN', 'KECHA'].map((group) => {
        const rows = items.filter((item) => item.group === group)
        if (rows.length === 0) return null
        return (
          <div key={group}>
            <p className="group">{group}</p>
            <div className="menu-card history-list">
              {rows.map((item) => (
                <article className="history-item" key={item.id}>
                  <span className="row-icon">{historyIcon(item)}</span>
                  <div className="history-copy">
                    <strong>{item.title}</strong>
                    <small>{item.subtitle}</small>
                    <span className={item.status === 'Bekor qilindi' ? 'error' : 'ok'}>{item.status}</span>
                  </div>
                  <em>{money(item.amount)}</em>
                </article>
              ))}
            </div>
          </div>
        )
      })}
    </Screen>
  )
}

function isMapFilter(value: string): value is MapFilter {
  return mapFilters.includes(value as MapFilter)
}

export function MapScreen() {
  const store = useStore()
  const [boot] = useState(() => loadMapState())
  const initialFilter = boot && isMapFilter(boot.filter) ? boot.filter : 'Magazinlar'
  const [filter, setFilter] = useState<MapFilter>(initialFilter)
  const [query, setQuery] = useState(boot?.query ?? '')
  const places = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return mapPlaces[filter].filter((place) => !needle || `${place.name} ${place.title}`.toLowerCase().includes(needle))
  }, [filter, query])
  const [selectedId, setSelectedId] = useState(boot?.selectedId || mapPlaces[initialFilter][0].id)
  const selected = places.find((place) => place.id === selectedId) ?? places[0] ?? null

  useEffect(() => {
    saveMapState({ filter, query, selectedId })
  }, [filter, query, selectedId])

  return (
    <Screen pad={false}>
      <MapCanvas withTabs>
        <div className="map-search">
          <IconSearch size={16} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Doʻkon, choyxona, dorixona…"
            aria-label="Xaritadan qidirish"
          />
        </div>
        <div className="chips overlay-chips">
          {mapFilters.map((item) => (
            <Chip
              key={item}
              label={item}
              selected={filter === item}
              onClick={() => {
                setFilter(item)
                setSelectedId(mapPlaces[item][0]?.id ?? '')
                setQuery('')
              }}
            />
          ))}
        </div>
        {places.map((place) => (
          <button
            key={place.id}
            className={`pin ${selected?.id === place.id ? 'on' : ''}`}
            style={{ top: place.top, left: place.left, right: place.right }}
            onClick={() => setSelectedId(place.id)}
            type="button"
          >
            {place.name}
          </button>
        ))}
        {selected ? (
          <div className="sheet store-sheet">
            <span className="row-icon"><IconStore size={18} /></span>
            <div>
              <strong>{selected.title}</strong>
              <small>{selected.meta}</small>
            </div>
            <button className="btn primary compact" onClick={() => store.open(selected.route)} type="button">
              Ochish
            </button>
          </div>
        ) : (
          <div className="sheet store-sheet empty-sheet">
            <strong>Hech narsa topilmadi</strong>
            <small>Boshqa nom yoki boʻlimni tanlang</small>
          </div>
        )}
      </MapCanvas>
    </Screen>
  )
}

export function MarketplaceHome() {
  const store = useStore()
  return (
    <Screen>
      <div className="top-row">
        <div>
          <h2>Market</h2>
          <p className="muted">Hamkor doʻkonlardan tez yetkazish</p>
        </div>
        <button className="icon-btn cart-btn" onClick={() => store.open('cart')} type="button" aria-label="Savat">
          <IconBag />
          {store.cartCount > 0 ? <span className="cart-count">{store.cartCount}</span> : null}
        </button>
      </div>
      <button className="search search-btn" onClick={() => store.open('search')} type="button">
        <IconSearch size={16} />
        <span>Mahsulot yoki doʻkon</span>
      </button>
      <div className="section-head">
        <h3>Boʻlimlar</h3>
        <small>{categories.length} ta boʻlim</small>
      </div>
      <div className="grid">
        {categories.map((category) => (
          <Card key={category.id} className="cat-card" onClick={() => store.open(category.route)}>
            <span className="cat-icon">{categoryIcons[category.id]}</span>
            <strong>{category.title}</strong>
            <small>{category.subtitle}</small>
          </Card>
        ))}
      </div>
    </Screen>
  )
}

export function ProfileScreen() {
  const store = useStore()
  const fullName = store.profile?.fullName ?? 'Eldor Komilov'
  const phoneLabel = store.profile?.phone
    ? `+998 ${localPhone(store.profile.phone)}`
    : '+998 90 123 45 67'

  return (
    <Screen>
      <h2>Profil</h2>
      <section className="profile-hero">
        <div className="avatar lg">{initials(fullName)}</div>
        <div className="profile-copy">
          <strong>{fullName}</strong>
          <p>{phoneLabel}</p>
          <span className="badge">
            {points(store.profile?.points ?? 2450)} ball · {store.profile?.tier ?? 'Gold'}
          </span>
        </div>
      </section>

      <p className="group">HISOB</p>
      <div className="menu-card">
        <Row title="Buyurtmalar" icon={<IconBag size={18} />} onClick={() => store.open('orders')} />
        <Row title="Toʻlov usullari" icon={<IconCard size={18} />} onClick={() => store.open('paymentMethods')} />
        <Row title="Saqlangan manzillar" icon={<IconPin size={18} />} onClick={() => store.open('savedAddresses')} />
        <Row title="Sevimli doʻkonlar" icon={<IconHeart size={18} />} onClick={() => store.open('favoriteStores')} />
      </div>

      <p className="group">ILOVA</p>
      <div className="menu-card">
        <Row
          title="Bildirishnomalar"
          icon={<IconBell size={18} />}
          trailing={String(store.notices.length)}
          onClick={() => store.open('notifications')}
        />
        <Row title="Sozlamalar" icon={<IconGear size={18} />} onClick={() => store.open('settings')} />
        <Row title="Yordam" icon={<IconHelp size={18} />} onClick={() => store.open('help')} />
        <Row title="Barcha xizmatlar" icon={<IconGrid size={18} />} onClick={() => store.open('allServices')} />
      </div>

      <p className="group">ISHLASH</p>
      <div className="menu-card">
        <Row title="Haydovchi boʻlish" icon={<IconCar size={18} />} onClick={() => store.switchRole('driver')} />
        <Row title="Kuryer boʻlish" icon={<IconBike size={18} />} onClick={() => store.switchRole('courier')} />
        <Row title="Yuk tashuvchi" icon={<IconTruck size={18} />} onClick={() => store.switchRole('cargo')} />
        <Row title="Hamkor paneli" icon={<IconStore size={18} />} onClick={() => store.switchRole('partner')} />
        <Row title="Ekranlar katalogi" icon={<IconList size={18} />} onClick={() => store.open('catalog')} />
      </div>

      <button className="btn logout" onClick={store.logout} type="button">
        <IconLogout size={18} />
        Chiqish
      </button>
    </Screen>
  )
}

export function SuperHome() {
  const store = useStore()
  return (
    <Screen>
      <div className="top-row">
        <div>
          <p className="muted">Yetkazish manzili</p>
          <strong>Mustaqillik koʻchasi, 15 · Uy</strong>
        </div>
      </div>
      <button className="search" onClick={() => store.open('search')} type="button">Nima qidiryapsiz?</button>
      <div className="grid two">
        <Card onClick={() => store.open('taxiBooking')}><strong>Taksi</strong><small>2 daqiqada</small></Card>
        <Card onClick={() => store.open('deliveryForm')}><strong>Kuryer</strong><small>Posilka</small></Card>
      </div>
      <p className="group">MASHHUR RESTORANLAR</p>
      {restaurants.slice(0, 3).map((restaurant) => (
        <Row key={restaurant.id} title={restaurant.name} subtitle={restaurant.meta} trailing={restaurant.eta} onClick={() => store.open('restaurant')} />
      ))}
    </Screen>
  )
}
