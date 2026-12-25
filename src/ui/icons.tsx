import type { ReactNode } from 'react'

type IconProps = { size?: number }

function Svg({ size = 20, children }: IconProps & { children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {children}
    </svg>
  )
}

const stroke = { stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

export function IconHome(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" {...stroke} />
    </Svg>
  )
}

export function IconClock(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8" {...stroke} />
      <path d="M12 8v4.5L15 15" {...stroke} />
    </Svg>
  )
}

export function IconMap(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M9 4.5 4 6.5v13l5-2 6 2 5-2v-13l-5 2-6-2Z" {...stroke} />
      <path d="M9 4.5v13M15 6.5v13" {...stroke} />
    </Svg>
  )
}

export function IconCar(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 14.5 6 9h12l2 5.5V19H4v-4.5Z" {...stroke} />
      <circle cx="7.5" cy="16.5" r="1.2" fill="currentColor" />
      <circle cx="16.5" cy="16.5" r="1.2" fill="currentColor" />
    </Svg>
  )
}

export function IconBag(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 8h12l-1 12H7L6 8Z" {...stroke} />
      <path d="M9 8V7a3 3 0 0 1 6 0v1" {...stroke} />
    </Svg>
  )
}

export function IconUser(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="8" r="3.2" {...stroke} />
      <path d="M5 19c1.4-3 4-4.5 7-4.5s5.6 1.5 7 4.5" {...stroke} />
    </Svg>
  )
}

export function IconBell(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 16h12l-1.2-2.2V10a4.8 4.8 0 1 0-9.6 0v3.8L6 16Z" {...stroke} />
      <path d="M10 18a2 2 0 0 0 4 0" {...stroke} />
    </Svg>
  )
}

export function IconPin(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" {...stroke} />
      <circle cx="12" cy="11" r="2" {...stroke} />
    </Svg>
  )
}

export function IconSearch(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="11" cy="11" r="6" {...stroke} />
      <path d="m16 16 4 4" {...stroke} />
    </Svg>
  )
}

export function IconBack(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M15 5 8 12l7 7" {...stroke} />
    </Svg>
  )
}

export function IconBox(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 8.5 12 4l8 4.5v9L12 22 4 17.5v-9Z" {...stroke} />
      <path d="M12 12v10M4 8.5 12 13l8-4.5" {...stroke} />
    </Svg>
  )
}

export function IconFood(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M7 4v8M10 4v8M7 12h3v8M16 4c2 2 2 6 0 8v8" {...stroke} />
    </Svg>
  )
}

export function IconPill(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="4" y="9" width="16" height="6" rx="3" transform="rotate(-35 12 12)" {...stroke} />
    </Svg>
  )
}

export function IconTruck(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3 8h11v9H3V8Zm11 3h4l3 3v3h-7v-6Z" {...stroke} />
      <circle cx="7" cy="18" r="1.4" fill="currentColor" />
      <circle cx="17" cy="18" r="1.4" fill="currentColor" />
    </Svg>
  )
}

export function IconGrid(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" {...stroke} />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" {...stroke} />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" {...stroke} />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" {...stroke} />
    </Svg>
  )
}

export function IconWheel(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8" {...stroke} />
      <circle cx="12" cy="12" r="2.2" {...stroke} />
      <path d="M12 4.2v5.2M6.4 16.5 10 14M17.6 16.5 14 14" {...stroke} />
    </Svg>
  )
}

export function IconRoute(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="6.5" cy="6.5" r="2" {...stroke} />
      <circle cx="17.5" cy="17.5" r="2" {...stroke} />
      <path d="M8 8c4 0 3 8 8 8" {...stroke} />
    </Svg>
  )
}

export function IconCard(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="6" width="17" height="12" rx="2.2" {...stroke} />
      <path d="M3.5 10h17" {...stroke} />
    </Svg>
  )
}

export function IconHeart(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 19s-7-4.4-7-9.1A3.9 3.9 0 0 1 12 7.2a3.9 3.9 0 0 1 7 2.7C19 14.6 12 19 12 19Z" {...stroke} />
    </Svg>
  )
}

export function IconGear(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="3" {...stroke} />
      <path d="M12 4.5v1.6M12 17.9v1.6M4.5 12h1.6M17.9 12h1.6M6.4 6.4l1.1 1.1M16.5 16.5l1.1 1.1M17.6 6.4l-1.1 1.1M7.5 16.5l-1.1 1.1" {...stroke} />
    </Svg>
  )
}

export function IconHelp(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8" {...stroke} />
      <path d="M9.6 9.4a2.4 2.4 0 1 1 3.5 2.1c-.7.4-1.1.9-1.1 1.7" {...stroke} />
      <circle cx="12" cy="16.4" r="0.7" fill="currentColor" />
    </Svg>
  )
}

export function IconBike(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="6.5" cy="16" r="2.4" {...stroke} />
      <circle cx="17.5" cy="16" r="2.4" {...stroke} />
      <path d="M6.5 16 10 8h4l3.5 8M10 8l2.2 8" {...stroke} />
    </Svg>
  )
}

export function IconStore(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 10.5 6 5h12l2 5.5V19H4v-8.5Z" {...stroke} />
      <path d="M9 19v-5h6v5" {...stroke} />
    </Svg>
  )
}

export function IconList(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M8 7h12M8 12h12M8 17h12M4 7h.01M4 12h.01M4 17h.01" {...stroke} />
    </Svg>
  )
}

export function IconGlobe(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8" {...stroke} />
      <path d="M4 12h16M12 4c2.4 2.6 2.4 13.4 0 16M12 4c-2.4 2.6-2.4 13.4 0 16" {...stroke} />
    </Svg>
  )
}

export function IconLogout(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M10 5H6a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h4" {...stroke} />
      <path d="M14 12H8M14 12l-2.2-2.2M14 12l-2.2 2.2" {...stroke} />
      <path d="M14 5h4a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-4" {...stroke} />
    </Svg>
  )
}
