import request from '@/api/axios-instance'
import { User, SimpleUser, UserForm } from '@/api/types/user'

// 用戶模組 API
export const userApi = {
  // 從 DummyJSON獲 取用戶列表
  getUsers: async (): Promise<User[]> => {
    const data = await request.get('/users') as { users: User[] }
    return data.users
  },

  // 從 DummyJSON 獲取單個用戶
  getUser: async (id: number): Promise<User> => {
    const data = await request.get(`/users/${id}`) as User
    return data
  },

  // 從 DummyJSON 搜索用戶
  searchUsers: async (query: string): Promise<User[]> => {
    const data = await request.get(`/users/search?q=${query}`) as { users: User[] }
    return data.users
  }
}

// 用戶 CRUD 操作（本地存儲）
export const userCrudApi = {
  // 獲取用戶列表（本地）
  getUsers: async (): Promise<SimpleUser[]> => {
    if (typeof window === 'undefined') return []
    
    const store = localStorage.getItem('users_data')
    if (store) {
      return JSON.parse(store)
    }
    
    // 如果本地沒有數據，從 DummyJSON 獲取並轉換
    try {
      const users = await userApi.getUsers()
      const simpleUsers: SimpleUser[] = users.map(user => ({
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        age: user.age,
        gender: user.gender as 'male' | 'female',
        username: user.username,
        image: user.image
      }))
      
      localStorage.setItem('users_data', JSON.stringify(simpleUsers))
      return simpleUsers
    } catch (error) {
      console.error('獲取初始用戶數據失敗:', error)
      return []
    }
  },

  // 創建用戶
  createUser: async (formData: UserForm): Promise<SimpleUser> => {
    const users = await userCrudApi.getUsers()
    const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1
    
    const newUser: SimpleUser = {
      id: newId,
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      age: parseInt(formData.age),
      gender: formData.gender,
      username: `${formData.firstName.toLowerCase()}.${formData.lastName.toLowerCase()}`,
      image: 'https://dummyjson.com/icon/user/128'
    }
    
    const updatedUsers = [...users, newUser]
    localStorage.setItem('users_data', JSON.stringify(updatedUsers))
    
    return newUser
  },

  // 更新用戶
  updateUser: async (id: number, formData: UserForm): Promise<SimpleUser> => {
    const users = await userCrudApi.getUsers()
    const index = users.findIndex(u => u.id === id)
    
    if (index === -1) {
      throw new Error('找不到用戶')
    }
    
    const updatedUser: SimpleUser = {
      ...users[index],
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      age: parseInt(formData.age),
      gender: formData.gender,
      username: `${formData.firstName.toLowerCase()}.${formData.lastName.toLowerCase()}`,
    }
    
    users[index] = updatedUser
    localStorage.setItem('users_data', JSON.stringify(users))
    
    return updatedUser
  },

  // 刪除用戶
  deleteUser: async (id: number): Promise<void> => {
    const users = await userCrudApi.getUsers()
    const filtered = users.filter(u => u.id !== id)
    
    if (filtered.length === users.length) {
      throw new Error('找不到用戶')
    }
    
    localStorage.setItem('users_data', JSON.stringify(filtered))
  }
}
