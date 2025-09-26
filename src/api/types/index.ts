// 統一導出所有類型
export * from '@/api/types/user'
export * from '@/api/types/product'
export * from '@/api/types/common'

// 通用 API 響應類型
export interface ApiResponse<T = unknown> {
  data: T
  message?: string
  status: number
}

// 分頁響應類型
export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

// 錯誤響應類型
export interface ApiError {
  status: number
  message: string
  data?: unknown
}
