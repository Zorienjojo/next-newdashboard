import { useQuery } from '@tanstack/react-query'
import { api } from '../index'

// 獲取所有數據
export function useQueryData<T>(endpoint: string) {
  const query = useQuery({
    queryKey: [endpoint],
    queryFn: async (): Promise<T[]> => {
      if (endpoint === 'users') {
        return await api.users.crud.getUsers() as T[]
      }
      if (endpoint === 'products') {
        return await api.products.getProducts() as T[]
      }
      if (endpoint === 'carts') {
        return await api.analytics.carts.getCarts() as T[]
      }
      if (endpoint === 'posts') {
        return await api.analytics.posts.getPosts() as T[]
      }
      throw new Error(`不支援的端點: ${endpoint}`)
    },
    staleTime: 5 * 60 * 1000,
  })

  return {
    data: query.data || null,
    loading: query.isPending,
    error: query.error?.message || null,
    refetch: () => query.refetch()
  }
}
