import { isMockMode } from './config'
import type { DriveuzApi } from './contract'
import { createLiveApi } from './live'
import { mockApi } from './mock'

let token: string | null = null
let language = 'uz'

export function setApiSession(nextToken: string | null, nextLanguage = language): void {
  token = nextToken
  language = nextLanguage
}

export const api: DriveuzApi = isMockMode() ? mockApi : createLiveApi(() => token, () => language)

export { apiConfig, isMockMode } from './config'
export { ApiError, toErrorMessage } from './errors'
export type { DriveuzApi } from './contract'
