// 產品相關類型定義

export interface Product {
  id: number
  title: string
  price: number
  category: string
  rating: number
  stock: number
  thumbnail: string
  brand: string
  discountPercentage: number
  images: string[]
}

// 產品查詢參數
export interface ProductQueryParams {
  page?: number
  limit?: number
  search?: string
  category?: string
  minPrice?: number
  maxPrice?: number
  sortBy?: 'price' | 'rating' | 'title'
  sortOrder?: 'asc' | 'desc'
}

