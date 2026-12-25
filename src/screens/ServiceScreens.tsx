import { cargoOffers, partners, savedPlaces, trips } from '../data/seed'
import { money } from '../format'
import { useStore } from '../store/AppStore'
import type { Route } from '../domain/types'
import { AppBar, Card, Chip, Field, PrimaryButton, Row, Screen, SecondaryButton } from '../ui/kit'
import { IconCard, IconGlobe, IconHeart, IconHelp, IconList, IconPin, IconStore } from '../ui/icons'

export function AllServices() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Barcha xizmatlar" />
      <p className="group">TRANSPORT</p>
      <Row title="Taksi" subtitle="Shahar ichida" onClick={() => store.open('taxiBooking')} />
      <Row title="Shaharlararo" onClick={() => store.open('intercity')} />
      <Row title="Peregon" onClick={() => store.open('peregon')} />
      <Row title="Yuk tashish" onClick={() => store.open('cargo')} />
      <p className="group">HAMKORLAR</p>
      <Row title="Avtoservis va moyka" onClick={() => store.open('partners')} />
      <p className="group">YETKAZISH</p>
      <Row title="Kuryer" onClick={() => store.open('deliveryForm')} />
      <Row title="Restoran" onClick={() => store.open('restaurants')} />
      <Row title="Milliy taomlar" onClick={() => store.open('nationalFood')} />
      <Row title="Dorixona" onClick={() => store.open('pharmacy')} />
    </Screen>
  )
}

export function NotificationsScreen() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Bildirishnomalar" />
      {store.notices.map((notice) => (
        <Card key={notice.id}>
          <div className="top-row"><strong>{notice.title}</strong><small>{notice.time}</small></div>
          <small>{notice.body}</small>
        </Card>
      ))}
    </Screen>
  )
}

export function OrdersScreen() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Buyurtmalar" />
      <Card onClick={() => store.open('tracking')}><strong>Rayhon milliy taomlari</strong><small>#48213 · Yoʻlda</small></Card>
      <Card onClick={() => store.open('taxiFound')}><strong>Taksi · Komfort</strong><small>Haydovchi yoʻlda</small></Card>
    </Screen>
  )
}

export function SettingsScreen() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Sozlamalar" />
      <div className="menu-card">
        <label className="toggle">
          Qorongʻi rejim
          <input type="checkbox" checked={store.dark} onChange={(event) => store.setDark(event.target.checked)} />
        </label>
        <Row title="Til" trailing={store.languageLabel} icon={<IconGlobe size={18} />} onClick={() => store.open('language')} />
      </div>
    </Screen>
  )
}

export function DeliveryForm() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Posilka joʻnatish" />
      <Card>
        <small>Qayerdan</small>
        <strong>Yangiyer bozori, darvoza oldida</strong>
        <small>Qayerga</small>
        <strong>Xovos, maktab №5 qarshisida</strong>
      </Card>
      <Field label="Qabul qiluvchi telefoni" placeholder="90 123 45 67" />
      <Chip label="Kichik" selected />
      <Chip label="Oʻrta" />
      <PrimaryButton onClick={() => store.open('deliveryCode')}>Kuryer chaqirish</PrimaryButton>
      <SecondaryButton onClick={() => store.open('deliveryErrors')}>Xato holatlari</SecondaryButton>
    </Screen>
  )
}

export function DeliveryCode() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Buyurtma #4821" />
      <Card>
        <strong>Topshirish kodi</strong>
        <div className="code">{['4', '8', '1', '9'].map((digit) => <span key={digit}>{digit}</span>)}</div>
      </Card>
      <PrimaryButton onClick={() => store.open('deliveryTrack')}>Kuzatish</PrimaryButton>
    </Screen>
  )
}

export function DeliveryTrack() {
  return (
    <Screen>
      <AppBar title="Buyurtma #4821" />
      <p>✓ Qabul qilindi · 14:02</p>
      <p>✓ Kuryer oldi · 14:20</p>
      <p>➜ Yoʻlda · hozir</p>
      <p>◷ Topshirildi · —</p>
    </Screen>
  )
}

export function DeliveryErrors() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Yetkazish holati" />
      <p className="banner warn">Kuryer topilmadi. Qayta urinib koʻring.</p>
      <PrimaryButton onClick={() => store.open('deliveryForm')}>Qayta chaqirish</PrimaryButton>
    </Screen>
  )
}

export function CargoScreen() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Yuk tashish" />
      <Card>
        <small>Olib ketish</small>
        <strong>Chilonzor 9-kvartal, 14-uy</strong>
        <small>Yetkazish</small>
        <strong>Yunusobod 4-mavze, 22-uy</strong>
      </Card>
      <Chip label="Yordamchi" selected />
      <Chip label="Qavat" selected />
      <Chip label="Sugʻurta" selected />
      <p>Taxminan 280–340 ming</p>
      <PrimaryButton onClick={() => store.open('cargoOffers')}>Takliflarni koʻrish</PrimaryButton>
    </Screen>
  )
}

export function CargoOffers() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Takliflar" subtitle="Mebel · 1.8 t · 14 km" />
      {cargoOffers.map((offer) => (
        <Card key={offer.id} onClick={() => store.open('cargoConfirmed')}>
          <strong>{offer.vehicle}</strong>
          <small>{offer.capacity} · {offer.carrier} · {offer.rating}</small>
          <p>{money(offer.price)}</p>
        </Card>
      ))}
    </Screen>
  )
}

export function CargoConfirmed() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Yuk band qilindi" />
      <Card>
        <p>Buyurtma #CG-10284</p>
        <p>Isuzu NPR 75 · 01 456 KAA</p>
        <strong>{money(298000)}</strong>
      </Card>
      <PrimaryButton onClick={() => store.open('cargoTracking')}>Kuzatish</PrimaryButton>
    </Screen>
  )
}

export function CargoTracking() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Yuk yoʻlda" />
      <p>Jasur T. · Yunusobod tomon</p>
      <PrimaryButton onClick={store.home}>Bosh sahifa</PrimaryButton>
    </Screen>
  )
}

export function PeregonScreen() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Peregon" />
      <p className="muted">Haydovchi mashinangizni manzilga olib boradi</p>
      <PrimaryButton onClick={() => store.open('peregonCar')}>Mashinani tanlash</PrimaryButton>
    </Screen>
  )
}

export function PeregonCar() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Mashina" />
      <Card>
        <strong>Chevrolet Cobalt · oq</strong>
        <small>01 A 777 BB</small>
        <p>{money(45000)}</p>
      </Card>
      <PrimaryButton onClick={() => store.open('peregonFound')}>Haydovchi chaqirish</PrimaryButton>
    </Screen>
  )
}

export function PeregonFound() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Haydovchi topildi" />
      <p>Jasur Toshmatov · ★ 4.9</p>
      <div className="code">{['4', '8', '2', '1'].map((digit) => <span key={digit}>{digit}</span>)}</div>
      <PrimaryButton onClick={() => store.open('peregonRide')}>Mashina yoʻlda</PrimaryButton>
    </Screen>
  )
}

export function PeregonRide() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Peregon safari" />
      <p>Haydovchi Usta Motors tomon ketmoqda</p>
      <PrimaryButton onClick={store.home}>Yakunlash</PrimaryButton>
    </Screen>
  )
}

export function IntercityScreen() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Shaharlararo" />
      <p className="muted">Yangiyer → Toshkent</p>
      {trips.map((trip) => (
        <Card key={trip.id} onClick={() => store.open('intercityOffer')}>
          <strong>{trip.depart} → {trip.arrive}</strong>
          <small>{trip.driver} ★ {trip.rating} · {trip.car}</small>
          <p>{money(trip.price)}</p>
        </Card>
      ))}
      <SecondaryButton onClick={() => store.open('intercityPublish')}>Safar eʼlon qilish</SecondaryButton>
      <SecondaryButton onClick={() => store.open('intercityRequests')}>Soʻrovlar</SecondaryButton>
    </Screen>
  )
}

export function IntercityOffer() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Reys tafsiloti" />
      <p>Akmal R. ★ 4.9 · Cobalt oq</p>
      <Field label="Sizning taklifingiz" value={String(store.offerPrice)} onChange={(event) => store.setOfferPrice(Number(event.target.value) || 0)} />
      <PrimaryButton onClick={() => store.open('intercityWaiting')}>Taklif yuborish</PrimaryButton>
    </Screen>
  )
}

export function IntercityWaiting() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Soʻrov yuborildi" />
      <h2>4:52</h2>
      <PrimaryButton onClick={() => store.open('intercityCounter')}>Haydovchi qarshi taklif qildi</PrimaryButton>
      <SecondaryButton onClick={() => store.open('intercityBooked')}>Oʻrin band qilindi</SecondaryButton>
    </Screen>
  )
}

export function IntercityCounter() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Qarshi taklif" />
      <p>Akmal 35 000 soʻm soʻradi</p>
      <PrimaryButton onClick={() => store.open('intercityBooked')}>Qabul qilish</PrimaryButton>
    </Screen>
  )
}

export function IntercityBooked() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Oʻrin band qilindi" />
      <Card>
        <p>Bugun, 15:00 · Avtovokzal</p>
        <strong>{money(store.offerPrice)}</strong>
      </Card>
      <PrimaryButton onClick={store.home}>Bosh sahifa</PrimaryButton>
    </Screen>
  )
}

export function IntercityPublish() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Safar eʼloni" />
      <Field label="Yoʻnalish" defaultValue="Toshkent → Samarqand" />
      <PrimaryButton onClick={store.back}>Eʼlon qilish</PrimaryButton>
    </Screen>
  )
}

export function IntercityRequests() {
  return (
    <Screen>
      <AppBar title="Soʻrovlar" />
      <Card><strong>Dilshod · 2 oʻrin</strong><small>32 000 soʻm taklif</small></Card>
    </Screen>
  )
}

export function PartnersScreen() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Hamkorlar" />
      {partners.map((partner) => (
        <Row key={partner.id} title={partner.name} subtitle={partner.meta} trailing={money(partner.priceFrom)} onClick={() => store.open('partnerDetail')} />
      ))}
    </Screen>
  )
}

export function PartnerDetail() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Usta Motors" />
      <Row title="Moy almashtirish" subtitle="40 daqiqa" trailing={money(180000)} />
      <PrimaryButton onClick={() => store.open('partnerBooking')}>Bron qilish</PrimaryButton>
    </Screen>
  )
}

export function PartnerBooking() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Vaqt tanlash" />
      <Chip label="Bugun 11:30" selected />
      <Chip label="Bugun 15:00" />
      <PrimaryButton onClick={() => store.open('partnerBooked')}>Tasdiqlash · {money(225000)}</PrimaryButton>
    </Screen>
  )
}

export function PartnerBooked() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Bron tasdiqlandi" />
      <p>Usta Motors · Bugun, 11:30</p>
      <p>Bron kodi YL-4821</p>
      <PrimaryButton onClick={store.home}>Bosh sahifa</PrimaryButton>
    </Screen>
  )
}

export function CatalogScreen() {
  const store = useStore()
  const items: { label: string; route: Route }[] = [
    { label: 'Super App', route: 'superHome' },
    { label: 'Taksi', route: 'taxiBooking' },
    { label: 'Timeout', route: 'taxiTimeout' },
    { label: 'Hududdan tashqari', route: 'taxiOutOfZone' },
    { label: 'Aloqa yoʻq', route: 'taxiNoConnection' },
    { label: 'Lokatsiya yoʻq', route: 'taxiNoLocation' },
    { label: 'Narx oʻzgardi', route: 'taxiPriceChanged' },
    { label: 'Posilka', route: 'deliveryForm' },
    { label: 'Yuk', route: 'cargo' },
    { label: 'Hamkorlar', route: 'partners' },
  ]
  return (
    <Screen>
      <AppBar title="Ekranlar katalogi" />
      <div className="menu-card">
        {items.map((item) => (
          <Row key={item.route} title={item.label} icon={<IconList size={18} />} onClick={() => store.open(item.route)} />
        ))}
      </div>
    </Screen>
  )
}

export function PaymentMethods() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Toʻlov usullari" />
      <Card className={store.payment === 'cash' ? 'on' : ''} onClick={() => store.setPayment('cash')}>
        <strong>Naqd</strong>
        <small>Haydovchi yoki kuryerga toʻlash {store.payment === 'cash' ? '· tanlangan' : ''}</small>
      </Card>
      <Card className={store.payment === 'card' ? 'on' : ''} onClick={() => store.setPayment('card')}>
        <strong>Uzcard · 8600 **** 4412</strong>
        <small>Karta orqali toʻlash {store.payment === 'card' ? '· tanlangan' : ''}</small>
      </Card>
    </Screen>
  )
}

export function SavedAddresses() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Manzillar" />
      <div className="menu-card">
        {savedPlaces.map((place) => (
          <Row
            key={place.id}
            title={place.label}
            subtitle={place.title}
            icon={<IconPin size={18} />}
            onClick={() => {
              store.setDestination(place.title)
              store.open('taxiBooking')
            }}
          />
        ))}
      </div>
    </Screen>
  )
}

export function FavoriteStores() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Sevimlilar" />
      <div className="menu-card">
        <Row title="Korzinka" subtitle="Market" icon={<IconStore size={18} />} onClick={() => store.open('groceries')} />
        <Row title="Rayhon" subtitle="Restoran" icon={<IconHeart size={18} />} onClick={() => store.open('restaurant')} />
      </div>
    </Screen>
  )
}

export function HelpScreen() {
  return (
    <Screen>
      <AppBar title="Yordam" />
      <div className="menu-card">
        <Row title="Buyurtma boʻyicha savol" icon={<IconHelp size={18} />} />
        <Row title="Toʻlov va qaytarish" icon={<IconCard size={18} />} />
        <Row title="Qoʻllab-quvvatlash · 1174" icon={<IconHelp size={18} />} />
      </div>
    </Screen>
  )
}

export function LanguageSettings() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Til" />
      <PrimaryButton onClick={() => store.setLanguage('uz')}>Oʻzbekcha</PrimaryButton>
      <SecondaryButton onClick={() => store.setLanguage('ru')}>Русский</SecondaryButton>
      <SecondaryButton onClick={() => store.setLanguage('en')}>English</SecondaryButton>
    </Screen>
  )
}
