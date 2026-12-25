import { useState } from 'react'
import { phone } from '../format'
import { useStore } from '../store/AppStore'
import type { LanguageCode } from '../domain/types'
import { PrimaryButton, Screen, SecondaryButton } from '../ui/kit'

const languages: { code: LanguageCode; label: string }[] = [
  { code: 'uz', label: 'Oʻzbekcha' },
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
]

export function LanguageScreen() {
  const store = useStore()
  const [selected, setSelected] = useState<LanguageCode>(store.language)
  return (
    <Screen>
      <div className="center-block">
        <div className="hero-icon">D</div>
        <h2>D-market</h2>
        <p className="muted">Tilni tanlang</p>
        {languages.map((language) => (
          <button
            key={language.code}
            className={`lang ${selected === language.code ? 'on' : ''}`}
            onClick={() => {
              setSelected(language.code)
              store.setLanguage(language.code)
            }}
            type="button"
          >
            {language.label}
            {selected === language.code ? ' ✓' : ''}
          </button>
        ))}
      </div>
      <PrimaryButton onClick={() => store.pickLanguage(selected)}>Davom etish</PrimaryButton>
    </Screen>
  )
}

export function PhoneScreen() {
  const store = useStore()
  const complete = store.phoneDigits.replace(/\D/g, '').length === 9
  return (
    <Screen>
      <h2>Telefon raqamingiz</h2>
      <p className="muted">Tasdiqlash kodi SMS orqali keladi. Parol kerak emas.</p>
      <div className="phone-field">
        <span>+998</span>
        <input
          inputMode="numeric"
          placeholder="90 123 45 67"
          value={phone(store.phoneDigits)}
          onChange={(event) => store.setPhoneDigits(event.target.value.replace(/\D/g, '').slice(0, 9))}
        />
      </div>
      {!complete && store.phoneDigits ? <p className="error">Raqam toʻliq emas</p> : null}
      {store.error ? <p className="error">{store.error}</p> : null}
      <div className="spacer" />
      <PrimaryButton disabled={!complete || store.busy} onClick={() => void store.submitPhone()}>
        {store.busy ? 'Yuborilmoqda…' : 'Kod olish'}
      </PrimaryButton>
    </Screen>
  )
}

export function SmsScreen() {
  const store = useStore()
  return (
    <Screen>
      <button className="text-btn" onClick={() => store.pickLanguage(store.language)} type="button">
        ← Orqaga
      </button>
      <h2>SMS-kodni kiriting</h2>
      <p className="muted">+998 {phone(store.phoneDigits)} raqamiga 6 xonali kod yuborildi.</p>
      <input
        className="otp"
        inputMode="numeric"
        maxLength={6}
        value={store.smsCode}
        onChange={(event) => store.setSmsCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
      />
      {store.smsError ? <p className="error">{store.smsError}</p> : null}
      <p className="muted">Demo: 123456 · 000000 xato · 111111 muddati · 999999 blok</p>
      <div className="spacer" />
      <PrimaryButton disabled={store.smsCode.length !== 6 || store.busy} onClick={() => void store.submitSms()}>
        {store.busy ? 'Tekshirilmoqda…' : 'Tasdiqlash'}
      </PrimaryButton>
    </Screen>
  )
}

export function NotifyScreen() {
  const store = useStore()
  return (
    <Screen>
      <div className="center-block">
        <div className="hero-icon">🔔</div>
        <h2>Bildirishnomalar</h2>
        <p className="muted">Haydovchi kelishi va buyurtma holatini oʻtkazib yubormang.</p>
      </div>
      <PrimaryButton onClick={store.finishNotifications}>Ruxsat berish</PrimaryButton>
      <SecondaryButton onClick={store.finishNotifications}>Keyinroq</SecondaryButton>
    </Screen>
  )
}

export function SignedOutScreen() {
  const store = useStore()
  return (
    <Screen>
      <div className="center-block">
        <div className="hero-icon">⎋</div>
        <h2>Sessiya tugadi</h2>
        <p className="muted">Qayta kiring. Token serverda bekor qilingan boʻlishi mumkin.</p>
      </div>
      <PrimaryButton onClick={() => store.pickLanguage(store.language)}>Qayta kirish</PrimaryButton>
    </Screen>
  )
}

export function BlockedScreen() {
  const store = useStore()
  return (
    <Screen>
      <div className="center-block">
        <h2>Hisob bloklangan</h2>
        <p className="muted">Qoʻllab-quvvatlash xizmatiga murojaat qiling.</p>
      </div>
      <PrimaryButton onClick={store.logout}>Chiqish</PrimaryButton>
    </Screen>
  )
}
