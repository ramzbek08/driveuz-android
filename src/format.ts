export function money(value: number): string {
  return `${value.toLocaleString('uz-UZ').replace(/,/g, '\u00A0')}\u00A0soʻm`
}

export function phone(digits: string): string {
  const only = digits.replace(/\D/g, '').slice(0, 9)
  const parts = [only.slice(0, 2), only.slice(2, 5), only.slice(5, 7), only.slice(7, 9)].filter(Boolean)
  return parts.join(' ')
}

export function localPhone(value: string): string {
  const digits = value.replace(/\D/g, '')
  const local = digits.startsWith('998') && digits.length > 9 ? digits.slice(-9) : digits.slice(0, 9)
  return phone(local)
}

export function initials(name: string): string {
  const letters = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
  return letters || 'EK'
}

export function points(value: number): string {
  return value.toLocaleString('uz-UZ').replace(/,/g, '\u00A0')
}
