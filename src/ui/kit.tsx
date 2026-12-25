import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from 'react'
import { useStore } from '../store/AppStore'
import type { Tab } from '../domain/types'
import { IconBack, IconBag, IconCar, IconClock, IconMap, IconUser } from './icons'

export function PrimaryButton({
  children,
  disabled,
  onClick,
}: {
  children: ReactNode
  disabled?: boolean
  onClick?: () => void
}) {
  return (
    <button className="btn primary" disabled={disabled} onClick={onClick} type="button">
      {children}
    </button>
  )
}

export function SecondaryButton({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  return (
    <button className="btn secondary" onClick={onClick} type="button">
      {children}
    </button>
  )
}

export function GhostButton({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  return (
    <button className="btn ghost" onClick={onClick} type="button">
      {children}
    </button>
  )
}

export function AppBar({ title, subtitle, right }: { title: string; subtitle?: string; right?: ReactNode }) {
  const store = useStore()
  return (
    <header className="appbar">
      <button className="icon-btn" onClick={store.back} type="button" aria-label="Orqaga">
        <IconBack />
      </button>
      <div>
        <h1>{title}</h1>
        {subtitle ? <p>{subtitle}</p> : null}
      </div>
      <div className="appbar-right">{right}</div>
    </header>
  )
}

export function Chip({
  label,
  selected,
  onClick,
}: {
  label: string
  selected?: boolean
  onClick?: () => void
}) {
  return (
    <button className={`chip ${selected ? 'on' : ''}`} onClick={onClick} type="button">
      {label}
    </button>
  )
}

export function Card({
  children,
  onClick,
  className,
}: {
  children: ReactNode
  onClick?: () => void
  className?: string
}) {
  const classes = ['card', onClick ? 'clickable' : '', className].filter(Boolean).join(' ')
  if (onClick) {
    return (
      <button className={classes} onClick={onClick} type="button">
        {children}
      </button>
    )
  }
  return <div className={classes}>{children}</div>
}

export function Field(props: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const { label, ...rest } = props
  return (
    <label className="field">
      <span>{label}</span>
      <input {...rest} />
    </label>
  )
}

export function Row({
  title,
  subtitle,
  trailing,
  icon,
  onClick,
  chevron = true,
}: {
  title: string
  subtitle?: string
  trailing?: string
  icon?: ReactNode
  onClick?: () => void
  chevron?: boolean
}) {
  return (
    <button className={`row ${onClick ? '' : 'static'}`} onClick={onClick} type="button">
      <span className="row-icon">{icon ?? '•'}</span>
      <span className="row-copy">
        <strong>{title}</strong>
        {subtitle ? <small>{subtitle}</small> : null}
      </span>
      {trailing ? <em>{trailing}</em> : null}
      {chevron && onClick ? <span className="chev">›</span> : <span />}
    </button>
  )
}

export function TabBar() {
  const store = useStore()
  const items: { id: Tab; label: string; icon: ReactNode }[] = [
    { id: 'history', label: 'Tarix', icon: <IconClock size={18} /> },
    { id: 'map', label: 'Xarita', icon: <IconMap size={18} /> },
    { id: 'taxi', label: 'Bosh', icon: <IconCar size={20} /> },
    { id: 'marketplace', label: 'Market', icon: <IconBag size={18} /> },
    { id: 'profile', label: 'Profil', icon: <IconUser size={18} /> },
  ]
  return (
    <nav className="tabbar">
      {items.map((item) => (
        <button
          key={item.id}
          className={`${store.tab === item.id ? 'on' : ''} ${item.id === 'taxi' ? 'home' : ''}`}
          onClick={() => {
            store.home()
            store.setTab(item.id)
          }}
          type="button"
        >
          <span>{item.icon}</span>
          {item.label}
        </button>
      ))}
    </nav>
  )
}

export function Screen({ children, pad = true }: { children: ReactNode; pad?: boolean }) {
  return <div className={`screen ${pad ? 'pad' : ''}`}>{children}</div>
}

export function Qty({ value, onMinus, onPlus }: { value: number; onMinus: () => void; onPlus: () => void }) {
  return (
    <div className="qty">
      <button onClick={onMinus} type="button">
        −
      </button>
      <span>{value}</span>
      <button onClick={onPlus} type="button">
        +
      </button>
    </div>
  )
}

export function IconButton(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className="icon-btn" type="button" {...props} />
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="empty">
      <strong>{title}</strong>
      <p>{text}</p>
    </div>
  )
}

export function StatusBanner({ text, tone = 'info' }: { text: string; tone?: 'info' | 'ok' | 'warn' | 'error' }) {
  return <p className={`banner ${tone}`}>{text}</p>
}

export function MapCanvas({ children, withTabs = false }: { children?: ReactNode; withTabs?: boolean }) {
  return (
    <div className={`map ${withTabs ? 'has-tabs' : ''}`}>
      <div className="map-road r1" />
      <div className="map-road r2" />
      <div className="map-block b1" />
      <div className="map-block b2" />
      {children}
    </div>
  )
}
