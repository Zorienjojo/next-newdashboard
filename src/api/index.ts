// 統一 API 入口
import { userApi, userCrudApi } from './modules/users'
import { productApi } from './modules/products'
import { authApi } from './modules/auth'
import { analyticsApi } from './modules/analytics'
import request from './axios-instance'

// 統一 API 對象
export const api: {
  users: typeof userApi & { crud: typeof userCrudApi }
  products: typeof productApi
  auth: typeof authApi
  analytics: typeof analyticsApi
  request: {
    get: typeof request.get
    post: typeof request.post
    put: typeof request.put
    delete: typeof request.delete
    patch: typeof request.patch
  }
} = {
  // 用戶相關
  users: {
    // 只讀操作（從 DummyJSON）
    ...userApi,
    
    // CRUD 操作（本地存儲）
    crud: userCrudApi
  },

  // 產品相關
  products: productApi,

  // 認證相關
  auth: authApi,

  // 分析相關
  analytics: analyticsApi,

  // 通用請求方法
  request: {
    get: request.get,
    post: request.post,
    put: request.put,
    delete: request.delete,
    patch: request.patch,
  }
}

// 導出類型
export type Api = typeof api

// 默認導出
export default api

// 兼容性導出（保持向後兼容）
export const unifiedApi = api

// 導出 axios 實例（供其他模組使用）
export { default as axiosInstance } from './axios-instance'