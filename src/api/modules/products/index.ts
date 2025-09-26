import request from '../../axios-instance'
import { Product, ProductQueryParams } from '../../types/product'

// 產品模組 API
export const productApi = {
  // 獲取產品列表
  getProducts: async (params?: ProductQueryParams): Promise<Product[]> => {
    const data = await request.get('/products') as { products: Product[] }
    return data.products
  },

  // 獲取單個產品
  getProduct: async (id: number): Promise<Product> => {
    const data = await request.get(`/products/${id}`) as Product
    return data
  },

  // 搜索產品
  searchProducts: async (query: string): Promise<Product[]> => {
    const data = await request.get(`/products/search?q=${query}`) as { products: Product[] }
    return data.products
  },

  // 獲取產品分類
  getCategories: async (): Promise<string[]> => {
    const data = await request.get('/products/categories') as string[]
    return data
  },

  // 根據分類獲取產品
  getProductsByCategory: async (category: string): Promise<Product[]> => {
    const data = await request.get(`/products/category/${category}`) as { products: Product[] }
    return data.products
  }
}
