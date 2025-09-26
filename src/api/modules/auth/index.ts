import request from '../../axios-instance'
import { LoginRequest, LoginResponse, RegisterRequest } from '../../types/common'

// 認證模組 API
export const authApi = {
  // 登入
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const data = await request.post('/auth/login', credentials) as LoginResponse
    return data
  },

  // 註冊
  register: async (userData: RegisterRequest): Promise<LoginResponse> => {
    const data = await request.post('/auth/register', userData) as LoginResponse
    return data
  },

  // 登出（本地操作）
  logout: async (): Promise<void> => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token')
    }
    return Promise.resolve()
  },

  // 刷新 Token
  refreshToken: async (): Promise<{ token: string }> => {
    const data = await request.post('/auth/refresh') as { token: string }
    return data
  },

  // 驗證 Token
  validateToken: async (): Promise<boolean> => {
    try {
      await request.get('/auth/me')
      return true
    } catch {
      return false
    }
  }
}
