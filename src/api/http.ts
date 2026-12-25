import { apiConfig } from './config'
import { ApiError } from './errors'

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE'
  body?: unknown
  token?: string | null
  language?: string
}

export async function http<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), apiConfig.timeoutMs)

  try {
    const response = await fetch(`${apiConfig.baseUrl}${path}`, {
      method: options.method ?? 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'Accept-Language': options.language ?? 'uz',
        ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
      },
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      signal: controller.signal,
    })

    const payload = (await response.json().catch(() => null)) as { message?: string; code?: string } | T | null

    if (!response.ok) {
      const message =
        payload && typeof payload === 'object' && 'message' in payload && payload.message
          ? payload.message
          : 'Server javobi xato'
      const code = payload && typeof payload === 'object' && 'code' in payload && payload.code ? payload.code : 'http_error'
      throw new ApiError(message, response.status, code)
    }

    return payload as T
  } catch (error) {
    if (error instanceof ApiError) throw error
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ApiError('Soʻrov vaqti tugadi', 408, 'timeout')
    }
    throw new ApiError('Internet aloqasi yoʻq', 0, 'network')
  } finally {
    window.clearTimeout(timer)
  }
}
