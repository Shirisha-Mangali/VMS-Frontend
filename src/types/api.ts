// Envelope shapes returned by VMS-Backend (src/core/http/responseHelper.js).
// Single-item success responses include a message; list responses do not.

export interface ApiSuccess<T> {
  success: true
  message: string
  data: T
}

export interface Pagination {
  page: number
  limit: number
  total: number
}

export interface ApiListSuccess<T> {
  success: true
  data: T[]
  pagination?: Pagination
}

// Normalized shape used throughout the frontend for any failed request.
// The backend actually returns two different error bodies depending on
// whether an AppError reached the central handler ({ success: false, message, errors? })
// or a zod validator middleware rejected the request first ({ message, errors? }, no `success`).
// Callers must only ever rely on `message`/`errors` here, never on a `success` flag.
export interface AppError {
  status: number
  message: string
  errors?: string[]
}
