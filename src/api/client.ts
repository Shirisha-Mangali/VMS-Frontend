import axios, { type AxiosError } from 'axios'
import type { AppError } from '../types/api'
import { getToken } from './tokenStore'

type UnauthorizedHandler = () => void

let onUnauthorized: UnauthorizedHandler | null = null

// AuthContext registers itself here once, so a 401 from any request can
// bounce the app back to the login screen without client.ts importing React.
export function registerUnauthorizedHandler(handler: UnauthorizedHandler): void {
  onUnauthorized = handler
}

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
})

apiClient.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

interface BackendErrorBody {
  // Present when an AppError reached the central error handler.
  success?: false
  message?: string
  errors?: string[]
}

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<BackendErrorBody>) => {
    const status = error.response?.status ?? 0
    const body = error.response?.data

    const message =
      body?.message ??
      (error.response
        ? 'Something went wrong. Please try again.'
        : 'Unable to reach the server. Check your connection and try again.')

    const normalized: AppError = {
      status,
      message,
      errors: body?.errors,
    }

    if (status === 401) {
      onUnauthorized?.()
    }

    return Promise.reject(normalized)
  },
)
