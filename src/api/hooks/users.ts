import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { userCrudApi } from '../modules/users'
import { SimpleUser, UserForm } from '../types/user'

// React Query 的 useMutation 處理會改變數據的操作 (新增/更新/刪除)

// 獲取用戶列表
export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: () => userCrudApi.getUsers(),
    staleTime: 5 * 60 * 1000, // 5 分鐘
  })
}

// 創建用戶
export function useCreateUser() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (formData: UserForm) => userCrudApi.createUser(formData),
    onSuccess: (newUser: SimpleUser) => {
      // 更新緩存
      queryClient.setQueryData(['users'], (oldUsers: SimpleUser[] | undefined) => {
        return oldUsers ? [...oldUsers, newUser] : [newUser]
      })
    },
    onError: (error) => {
      console.error('創建用戶失敗:', error)
    }
  })
}

// 更新用戶
export function useUpdateUser() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ id, userData }: { id: number; userData: UserForm }) => 
      userCrudApi.updateUser(id, userData),
    onSuccess: (updatedUser: SimpleUser) => {
      // 更新緩存
      queryClient.setQueryData(['users'], (oldUsers: SimpleUser[] | undefined) => {
        return oldUsers?.map(user => 
          user.id === updatedUser.id ? updatedUser : user
        ) || []
      })
    },
    onError: (error) => {
      console.error('更新用戶失敗:', error)
    }
  })
}

// 刪除用戶
export function useDeleteUser() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (id: number) => userCrudApi.deleteUser(id),
    onSuccess: (_, deletedId) => {
      // 更新緩存
      queryClient.setQueryData(['users'], (oldUsers: SimpleUser[] | undefined) => {
        return oldUsers?.filter(user => user.id !== deletedId) || []
      })
    },
    onError: (error) => {
      console.error('刪除用戶失敗:', error)
    }
  })
}

