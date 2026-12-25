import { useEffect, useMemo, useState } from 'react'
import { api } from '../api'
import { places, savedPlaces, tariffs } from '../data/seed'
import { money } from '../format'
import { useStore } from '../store/AppStore'
import type { Place, Tariff } from '../domain/types'
import { AppBar, Card, Chip, EmptyState, Field, MapCanvas, PrimaryButton, Screen, SecondaryButton } from '../ui/kit'
import { IconCar, IconCard, IconPin, IconTruck } from '../ui/icons'

function tariffIcon(tariff: Tariff) {
  return tariff.id === 'van' ? <IconTruck size={18} /> : <IconCar size={18} />
}

function chooseDestination(store: ReturnType<typeof useStore>, title: string) {
  store.setDestination(title)
  const previous = store.stack[store.stack.length - 2]
  store.back()
  if (previous !== 'taxiBooking') store.open('taxiBooking')
}

export function TaxiDestination() {
  const store = useStore()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Place[]>(places)

  useEffect(() => {
    void api.searchPlaces(query).then(setResults)
  }, [query])

  return (
    <Screen>
      <AppBar title="Manzil" subtitle={`Qayerdan · ${store.pickup}`} />
      <Field label="Qayerga" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Koʻcha, joy yoki manzil" />
      <div className="quick-places">
        {savedPlaces.map((place) => (
          <button key={place.id} className="chip" onClick={() => chooseDestination(store, place.title)} type="button">
            {place.label}
          </button>
        ))}
      </div>
      {results.length === 0 ? <EmptyState title="Topilmadi" text="Boshqa nom bilan qidiring." /> : null}
      {results.map((place) => (
        <Card key={place.id} onClick={() => chooseDestination(store, place.title)}>
          <strong>{place.title}</strong>
          <small>{place.subtitle} · {place.km}</small>
        </Card>
      ))}
    </Screen>
  )
}

export function TaxiBooking() {
  const store = useStore()
  return (
    <Screen pad={false}>
      <MapCanvas>
        <AppBar title="Taksi" right={<button className="text-btn" onClick={() => store.open('taxiExtras')} type="button">Qoʻshimcha</button>} />
        <div className="sheet booking-sheet">
          <div className="sheet-handle" />
          <div className="booking-meta">
            <strong>14 daq · 4.2 km</strong>
            <small>{store.tariff.car} · {store.tariff.seats} oʻrin</small>
          </div>
          <div className="booking-route">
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
                <small>Qayerga</small>
                <strong>{store.destination}</strong>
              </span>
              <IconPin size={16} />
            </button>
          </div>
          <div className="tariff-grid">
            {tariffs.map((tariff) => (
              <button
                key={tariff.id}
                className={`tariff ${store.tariff.id === tariff.id ? 'on' : ''}`}
                onClick={() => store.setTariff(tariff)}
                type="button"
              >
                <span className="tariff-top">
                  <span className="tariff-icon">{tariffIcon(tariff)}</span>
                  <em>{tariff.eta}</em>
                </span>
                <strong>{tariff.name}</strong>
                <small>{tariff.hint} · {tariff.car}</small>
                <b>{money(tariff.price)}</b>
              </button>
            ))}
          </div>
          <div className="pay-row">
            <button className={`pay-btn ${store.payment === 'cash' ? 'on' : ''}`} onClick={() => store.setPayment('cash')} type="button">
              Naqd
            </button>
            <button className={`pay-btn ${store.payment === 'card' ? 'on' : ''}`} onClick={() => store.setPayment('card')} type="button">
              <IconCard size={16} /> Karta
            </button>
          </div>
          {store.extras.length > 0 ? <p className="muted extras-note">{store.extras.join(' · ')}</p> : null}
          {store.error ? <p className="error">{store.error}</p> : null}
          <PrimaryButton disabled={store.busy} onClick={() => void store.startRide()}>
            {store.tariff.name} chaqirish · {money(store.tariff.price)}
          </PrimaryButton>
        </div>
      </MapCanvas>
    </Screen>
  )
}

export function TaxiExtras() {
  const store = useStore()
  const options = ['Ayol haydovchi', 'Bolalar oʻrindigʻi', 'Uy hayvoni', 'Tinch safar', 'Boshqa odam uchun']
  return (
    <Screen>
      <AppBar title="Qoʻshimcha" />
      {options.map((option) => (
        <Chip key={option} label={option} selected={store.extras.includes(option)} onClick={() => store.toggleExtra(option)} />
      ))}
      <PrimaryButton onClick={store.back}>Saqlash</PrimaryButton>
    </Screen>
  )
}

export function TaxiSearching() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Qidiruv" />
      <h2>Haydovchi qidirilmoqda…</h2>
      <p className="muted">{store.pickup} → {store.destination}</p>
      <SecondaryButton onClick={() => store.open('taxiTimeout')}>Kutish choʻzildi</SecondaryButton>
      <SecondaryButton onClick={() => void store.cancelRide('Rejam oʻzgardi')}>Bekor qilish</SecondaryButton>
    </Screen>
  )
}

export function TaxiFound() {
  const store = useStore()
  const ride = store.ride
  return (
    <Screen>
      <AppBar title="Haydovchi yoʻlda" />
      <h2>{ride?.etaMin ?? 3} daq</h2>
      <Card>
        <strong>{ride?.driverName ?? 'Sherzod'} ★ {ride?.driverRating ?? '4.92'}</strong>
        <small>{ride?.car ?? 'Chevrolet Cobalt'} · {ride?.plate ?? '01 777 BA'}</small>
      </Card>
      <div className="grid two">
        <SecondaryButton onClick={() => store.open('taxiChat')}>Xabar</SecondaryButton>
        <SecondaryButton onClick={() => store.open('taxiSOS')}>Xavfsizlik</SecondaryButton>
        <SecondaryButton onClick={() => store.open('taxiPin')}>PIN kod</SecondaryButton>
        <SecondaryButton onClick={() => store.open('taxiCancel')}>Bekor</SecondaryButton>
      </div>
      <PrimaryButton onClick={() => { store.advanceRide('driver_arrived'); store.open('taxiWaitFree') }}>Haydovchi keldi</PrimaryButton>
    </Screen>
  )
}

export function TaxiWait({ paid }: { paid: boolean }) {
  const store = useStore()
  return (
    <Screen>
      <AppBar title={paid ? 'Pullik kutish' : 'Haydovchi sizni kutyapti'} />
      <p className={paid ? 'warn' : 'ok'}>{paid ? 'PULLIK KUTISH' : 'BEPUL KUTISH'}</p>
      <h2>{paid ? '02:15' : '8:42'}</h2>
      {!paid ? <SecondaryButton onClick={() => store.open('taxiWaitPaid')}>Pullik kutish</SecondaryButton> : null}
      <PrimaryButton onClick={() => { store.advanceRide('in_progress'); store.open('taxiLive') }}>Safarni boshlash</PrimaryButton>
    </Screen>
  )
}

export function TaxiLive() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Jonli safar" />
      <Card>
        <strong>Manzilga 9 daqiqa</strong>
        <small>{store.destination}</small>
      </Card>
      <SecondaryButton onClick={() => store.open('taxiStop')}>Toʻxtash qoʻshish</SecondaryButton>
      <button className="sos" onClick={() => store.open('taxiSOS')} type="button">SOS</button>
      <PrimaryButton onClick={() => { store.advanceRide('finished'); store.open('taxiComplete') }}>Yetib keldik</PrimaryButton>
    </Screen>
  )
}

export function TaxiComplete() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Safar yakunlandi" />
      <h2>{money(store.ride?.price ?? store.tariff.price)}</h2>
      <p className="muted">{store.payment === 'cash' ? 'Naqd' : 'Karta'} · 4,2 km</p>
      <div className="chips">
        {[1, 2, 3, 4, 5].map((star) => (
          <Chip key={star} label={`${star} ★`} selected={store.rating === star} onClick={() => store.setRating(star)} />
        ))}
      </div>
      <PrimaryButton onClick={() => store.open('taxiReceipt')}>Chek</PrimaryButton>
      <SecondaryButton onClick={store.home}>Bosh sahifa</SecondaryButton>
    </Screen>
  )
}

export function TaxiChat() {
  const store = useStore()
  return (
    <Screen>
      <AppBar title="Chat" subtitle="Sherzod · Cobalt" />
      {store.chat.map((message) => (
        <p key={message.id} className={`bubble ${message.mine ? 'mine' : ''}`}>{message.text}</p>
      ))}
      <div className="composer">
        <input value={store.chatDraft} onChange={(event) => store.setChatDraft(event.target.value)} placeholder="Xabar yozing…" />
        <button onClick={store.sendChat} type="button">Yuborish</button>
      </div>
    </Screen>
  )
}

export function TaxiSOS() {
  return (
    <Screen>
      <AppBar title="Favqulodda yordam" />
      <p className="muted">Koordinatalar operatorga yuboriladi.</p>
      <PrimaryButton>112</PrimaryButton>
      <SecondaryButton>102 · Politsiya</SecondaryButton>
      <SecondaryButton>103 · Tez yordam</SecondaryButton>
    </Screen>
  )
}

export function TaxiCancel() {
  const store = useStore()
  const [reason, setReason] = useState('Rejam oʻzgardi')
  const reasons = useMemo(() => ['Rejam oʻzgardi', 'Haydovchi kechikyapti', 'Boshqa taksi topdim'], [])
  return (
    <Screen>
      <AppBar title="Bekor qilish" />
      {reasons.map((item) => (
        <Chip key={item} label={item} selected={reason === item} onClick={() => setReason(item)} />
      ))}
      <PrimaryButton onClick={() => void store.cancelRide(reason)}>Buyurtmani bekor qilish</PrimaryButton>
    </Screen>
  )
}

export function SimpleTaxiState({ title, text, action }: { title: string; text: string; action?: string }) {
  const store = useStore()
  return (
    <Screen>
      <AppBar title={title} />
      <EmptyState title={title} text={text} />
      <PrimaryButton onClick={store.home}>{action ?? 'Bosh sahifa'}</PrimaryButton>
    </Screen>
  )
}
