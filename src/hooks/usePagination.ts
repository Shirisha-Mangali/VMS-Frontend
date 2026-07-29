import { useState } from 'react'

export interface UsePaginationResult {
  page: number
  limit: number
  setPage: (page: number) => void
}

export function usePagination(initialLimit = 10): UsePaginationResult {
  const [page, setPage] = useState(1)
  const [limit] = useState(initialLimit)

  return { page, limit, setPage }
}
