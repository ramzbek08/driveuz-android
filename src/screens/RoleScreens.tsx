import { useEffect, useState } from 'react'
import { money } from '../format'
import { useStore } from '../store/AppStore'
import { loadRoleState, saveRoleState, type DriverPhase } from '../store/persist'
import { Card, PrimaryButton, Screen, SecondaryButton } from '../ui/kit'

function persistRole(patch: Partial<{
  driverStep: number
  driverOnline: boolean
  driverPhase: DriverPhase
  courierTaken: boolean
}>): void {
  const current = loadRoleState()
  saveRoleState({
    driverStep: patch.driverStep ?? current?.driverStep ?? 1,
    driverOnline: patch.driverOnline ?? current?.driverOnline ?? false,
    driverPhase: patch.driverPhase ?? current?.driverPhase ?? 'idle',
    courierTaken: patch.courierTaken ?? current?.courierTaken ?? false,
  })
}

export function DriverRole() {
  const store = useStore()
  const [boot] = useState(() => loadRoleState())
  const [step, setStep] = useState(boot?.driverStep ?? 1)
  const [online, setOnline] = useState(boot?.driverOnline ?? false)
  const [phase, setPhase] = useState<DriverPhase>(boot?.driverPhase ?? 'idle')

  useEffect(() => {
    persistRole({ driverStep: step, driverOnline: online, driverPhase: phase })
  }, [step, online, phase])

  if (step < 4) {
    return (
      <Screen>
        <div className="top-row">
          <h2>Haydovchi</h2>
          <button className="text-btn" onClick={() => store.switchRole('client')} type="button">Mijoz</button>
        </div>
        {step === 1 ? <p>Transport: Komfort sedan</p> : null}
        {step === 2 ? <p>Hujjatlar: guvohnoma, texpasport, mashina rasmlari</p> : null}
        {step === 3 ? <p className="banner warn">Tekshiruv: Yangiyer, Navoiy 12. Rad sababi serverdan keladi.</p> : null}
        <PrimaryButton onClick={() => setStep(step + 1)}>{step === 3 ? 'Liniyaga chiqish' : 'Davom etish'}</PrimaryButton>
      </Screen>
    )
  }

  return (
    <Screen>
      <div className="top-row">
        <h2>Haydovchi</h2>
        <button className="text-btn" onClick={() => store.switchRole('client')} type="button">Mijoz</button>
      </div>
      <label className="toggle">
        {online ? 'Liniyada' : 'Liniyaga chiqish'}
        <input type="checkbox" checked={online} onChange={(event) => setOnline(event.target.checked)} />
      </label>
      {online && phase === 'idle' ? <PrimaryButton onClick={() => setPhase('offer')}>Yangi taklif</PrimaryButton> : null}
      {phase === 'offer' ? (
        <Card>
          <strong>Yangi buyurtma · {money(19000)}</strong>
          <small>Mustaqillik, 15 → Toshkent City Mall</small>
          <PrimaryButton onClick={() => setPhase('pickup')}>Qabul qilish</PrimaryButton>
        </Card>
      ) : null}
      {phase === 'pickup' ? <PrimaryButton onClick={() => setPhase('trip')}>Yetib keldim</PrimaryButton> : null}
      {phase === 'trip' ? <PrimaryButton onClick={() => setPhase('cash')}>Safarni yakunlash</PrimaryButton> : null}
      {phase === 'cash' ? (
        <Card>
          <p>Mijozdan oling {money(19000)}</p>
          <PrimaryButton onClick={() => setPhase('idle')}>Naqd olindi</PrimaryButton>
        </Card>
      ) : null}
    </Screen>
  )
}

export function CourierRole() {
  const store = useStore()
  const [boot] = useState(() => loadRoleState())
  const [taken, setTaken] = useState(boot?.courierTaken ?? false)

  useEffect(() => {
    persistRole({ courierTaken: taken })
  }, [taken])

  return (
    <Screen>
      <div className="top-row">
        <h2>Kuryer</h2>
        <button className="text-btn" onClick={() => store.switchRole('client')} type="button">Mijoz</button>
      </div>
      <Card>
        <strong>{taken ? 'Yetkazilmoqda' : 'Yangi yetkazma'}</strong>
        <small>Rayhon → Mustaqillik, 15 · 18 500 soʻm</small>
      </Card>
      <PrimaryButton onClick={() => setTaken(true)}>{taken ? 'Topshirish kodi 4819' : 'Qabul qilish'}</PrimaryButton>
    </Screen>
  )
}

export function CargoRole() {
  const store = useStore()
  return (
    <Screen>
      <div className="top-row">
        <h2>Yuk tashuvchi</h2>
        <button className="text-btn" onClick={() => store.switchRole('client')} type="button">Mijoz</button>
      </div>
      <Card>
        <strong>Mebel · 1.8 t · 320 000 soʻm</strong>
        <small>Chilonzor → Yunusobod</small>
      </Card>
      <PrimaryButton>Qabul qilish</PrimaryButton>
    </Screen>
  )
}

export function PartnerRole() {
  const store = useStore()
  return (
    <Screen>
      <div className="top-row">
        <h2>Hamkor · Bugun</h2>
        <button className="text-btn" onClick={() => store.switchRole('client')} type="button">Mijoz</button>
      </div>
      <p className="ok">Ochiq — buyurtma qabul qilinmoqda</p>
      <Card>
        <strong>#48213 · 1:12</strong>
        <small>2× Lavash klassik, 1× Ayron · 58 000 soʻm</small>
        <PrimaryButton>Qabul qilish</PrimaryButton>
      </Card>
      <Card>
        <strong>#48211</strong>
        <small>1× Shaurma · Tayyorlanmoqda</small>
        <SecondaryButton>Tayyor</SecondaryButton>
      </Card>
    </Screen>
  )
}
