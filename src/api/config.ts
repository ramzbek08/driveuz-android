import type { ApiMode } from '../domain/types'

function readMode(value: string | undefined): ApiMode {
  return value === 'live' ? 'live' : 'mock'
}

export const apiConfig = {
  baseUrl: (import.meta.env.VITE_API_BASE_URL ?? 'https://api.driveuz.uz').replace(/\/$/, ''),
  mode: readMode(import.meta.env.VITE_API_MODE),
  timeoutMs: 12_000,
}

export function isMockMode(): boolean {
  return apiConfig.mode !== 'live'
}
