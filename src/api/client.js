import axios from 'axios'
import { applyAuthInterceptor } from './interceptors/authInterceptor'
import { applyErrorInterceptor } from './interceptors/errorInterceptor'

export function createApiClient(baseURL, tokenStore) {
  const timeoutMs = Number(import.meta.env.VITE_API_TIMEOUT_MS)
  const client = axios.create({
    baseURL,
    timeout: Number.isFinite(timeoutMs) && timeoutMs > 0 ? timeoutMs : 10000
  })
  applyAuthInterceptor(client, tokenStore)
  applyErrorInterceptor(client)
  return client
}
