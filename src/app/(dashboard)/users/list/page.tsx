"use client"

import { DashboardCard } from "@/components/ui/dashboard-card"
import { useState } from "react"
import { SimpleUser, UserForm } from "@/api/types/user"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import Image from "next/image"
import {
  Users,
  UserPlus,
  Edit,
  UserX,
  Mail,
  Phone,
  Search,
  Save,
  X,
  Calendar,
  PersonStanding,
  User as UserIcon
} from "lucide-react"
import { useQueryData } from '@/api/hooks/common'
import { useCreateUser, useUpdateUser, useDeleteUser } from '@/api/hooks/users'

export default function UsersListPage() {
  // ==========================================
  // 1. 數據：React Query Hooks（處理 API 調用）
  // ==========================================
  const { data: users = [], loading, error } = useQueryData<SimpleUser>('users')
  const createMutation = useCreateUser()  // 創建用戶的 API 
  const updateMutation = useUpdateUser()  // 更新用戶的 API 
  const deleteMutation = useDeleteUser()  // 刪除用戶的 API 

  // ==========================================
  // 2. UI 狀態：頁面狀態管理
  // ==========================================
  const [searchTerm, setSearchTerm] = useState('')
  const [editingUser, setEditingUser] = useState<number | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [showAddForm, setShowAddForm] = useState(false)
  const [formData, setFormData] = useState<UserForm>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    age: '',
    gender: 'male'
  })

  const itemsPerPage = 15

  // ==========================================
  // 3. 計算：數據處理和分頁
  // ==========================================
  const filteredUsers = (users || []).filter(user =>
    user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + itemsPerPage)

  // ==========================================
  // 4. UI 交互：表單狀態管理
  // ==========================================
  
  // 進入編輯模式：將用戶數據填入表單
  const startEdit = (user: SimpleUser) => {
    setEditingUser(user.id)
    setFormData({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      age: user.age?.toString() || '',
      gender: user.gender
    })
  }

  // 取消編輯：清空表單和編輯狀態
  const cancelEdit = () => {
    setEditingUser(null)
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      age: '',
      gender: 'male'
    })
  }

  // ==========================================
  // 5. CRUD 操作（調用 Mutation Hooks）
  // ==========================================
  
  // 新增用戶：調用 createMutation
  const addUser = async () => {
    try {
      await createMutation.mutateAsync(formData)
      setShowAddForm(false)
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        age: '',
        gender: 'male'
      })
    } catch (error) {
      console.error('新增失敗:', error)
    }
  }

  // 保存編輯：調用 updateMutation
  const saveEdit = async (userId: number) => {
    try {
      await updateMutation.mutateAsync({
        id: userId,
        userData: formData
      })
      setEditingUser(null)
    } catch (error) {
      console.error('保存失敗:', error)
    }
  }

  // 刪除用戶：調用 deleteMutation
  const handleDelete = async (userId: number) => {
    if (confirm('確定要刪除這個用戶嗎？')) {
      try {
        await deleteMutation.mutateAsync(userId)
      } catch (error) {
        console.error('刪除失敗:', error)
      }
    }
  }


  const handleFormChange = (field: keyof UserForm, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">載入用戶數據中...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-red-500">載入失敗: {error}</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* 統計卡片 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          icon={<Users className="h-5 w-5" />}
          title="總用戶數"
          description="所有用戶的總數"
          value={(users || []).length.toString()}
        />
        <DashboardCard
          icon={<UserIcon className="h-5 w-5" />}
          title="男性用戶"
          description="男性用戶數量"
          value={(users || []).filter(u => u.gender === 'male').length.toString()}
        />
        <DashboardCard
          icon={<UserIcon className="h-5 w-5" />}
          title="女性用戶"
          description="女性用戶數量"
          value={(users || []).filter(u => u.gender === 'female').length.toString()}
        />
        <DashboardCard
          icon={<Calendar className="h-5 w-5" />}
          title="平均年齡"
          description="所有用戶的平均年齡"
          value={(users || []).length > 0 ? Math.round((users || []).reduce((sum, u) => sum + u.age, 0) / (users || []).length).toString() : '0'}
        />
      </div>

      {/* 搜索和新增 */}
      <DashboardCard title="用戶管理" description="搜索、新增和編輯用戶">
        <div className="space-y-4">
          {/* 搜索欄 */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="搜尋用戶姓名或信箱..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Button
              onClick={() => setShowAddForm(!showAddForm)}
              className="flex-shrink-0"
            >
              <UserPlus className="h-4 w-4 mr-2" />
              {showAddForm ? '取消新增' : '新增用戶'}
            </Button>
          </div>

          {/* 新增用戶表單 */}
          {showAddForm && (
            <div className="p-4 border rounded-lg bg-gray-50">
              <h3 className="text-lg font-medium mb-4">新增用戶</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">姓名</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => handleFormChange('firstName', e.target.value)}
                    variant="white"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">姓氏</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => handleFormChange('lastName', e.target.value)}
                    variant="white"
                  />
                </div>
                <div>
                  <Label htmlFor="email">信箱</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleFormChange('email', e.target.value)}
                    variant="white"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">電話</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleFormChange('phone', e.target.value)}
                    variant="white"
                  />
                </div>
                <div>
                  <Label htmlFor="age">年齡</Label>
                  <Input
                    id="age"
                    type="number"
                    value={formData.age}
                    onChange={(e) => handleFormChange('age', e.target.value)}
                    variant="white"
                  />
                </div>
                <div>
                  <Label htmlFor="gender">性別</Label>
                  <select
                    id="gender"
                    value={formData.gender}
                    onChange={(e) => handleFormChange('gender', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white"
                  >
                    <option value="male">男</option>
                    <option value="female">女</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button onClick={addUser} disabled={createMutation.isPending}>
                  {createMutation.isPending ? '新增中...' : '新增用戶'}
                </Button>
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  取消
                </Button>
              </div>
            </div>
          )}
        </div>
      </DashboardCard>

      {/* 用戶列表 */}
      <DashboardCard title="用戶列表" description={`顯示 ${filteredUsers.length} 個用戶`}>
        <div className="space-y-4">
          {paginatedUsers.map((user) => (
            <div key={user.id} className="flex items-center space-x-4 p-4 border rounded-lg">
              <Image
                src={user.image}
                alt={`${user.firstName} ${user.lastName}`}
                width={64}
                height={64}
                className="rounded-full flex-shrink-0"
              />
              
              <div className="flex-1 min-w-0">
                {editingUser === user.id ? (
                  // 編輯模式
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <Label htmlFor={`edit-firstName-${user.id}`}>姓名</Label>
                      <Input
                        id={`edit-firstName-${user.id}`}
                        value={formData.firstName}
                        onChange={(e) => handleFormChange('firstName', e.target.value)}
                        variant="white"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`edit-lastName-${user.id}`}>姓氏</Label>
                      <Input
                        id={`edit-lastName-${user.id}`}
                        value={formData.lastName}
                        onChange={(e) => handleFormChange('lastName', e.target.value)}
                        variant="white"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`edit-email-${user.id}`}>信箱</Label>
                      <Input
                        id={`edit-email-${user.id}`}
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleFormChange('email', e.target.value)}
                        variant="white"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`edit-phone-${user.id}`}>電話</Label>
                      <Input
                        id={`edit-phone-${user.id}`}
                        value={formData.phone}
                        onChange={(e) => handleFormChange('phone', e.target.value)}
                        variant="white"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`edit-age-${user.id}`}>年齡</Label>
                      <Input
                        id={`edit-age-${user.id}`}
                        type="number"
                        value={formData.age}
                        onChange={(e) => handleFormChange('age', e.target.value)}
                        variant="white"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`edit-gender-${user.id}`}>性別</Label>
                      <select
                        id={`edit-gender-${user.id}`}
                        value={formData.gender}
                        onChange={(e) => handleFormChange('gender', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white"
                      >
                        <option value="male">男</option>
                        <option value="female">女</option>
                      </select>
                    </div>
                  </div>
                ) : (
                  // 顯示模式
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <div className="flex items-center text-sm text-gray-700 gap-1">
                        <UserIcon className="h-4 w-4" />
                        <Label className="text-gray-600 mr-2">姓名</Label>
                      </div>
                      <p className="text-sm font-medium">{user.firstName} {user.lastName}</p>
                    </div>
                    <div>
                      <div className="flex items-center text-sm text-gray-700 gap-1">
                        <Mail className="h-4 w-4" />
                        <Label className="text-gray-600 mr-2">信箱</Label>
                      </div>
                      <p className="text-sm text-gray-700">{user.email}</p>
                    </div>
                    <div>
                      <div className="flex items-center text-sm text-gray-700 gap-1">
                        <Phone className="h-4 w-4" />
                        <Label className="text-gray-600 mr-2">電話</Label>
                      </div>
                      <p className="text-sm text-gray-700">{user.phone}</p>
                    </div>
                    <div>
                      <div className="flex items-center text-sm text-gray-700 gap-1">
                        <Calendar className="h-4 w-4" />
                        <Label className="text-gray-600 mr-2">年齡</Label>
                      </div>
                      <p className="text-sm text-gray-700">{user.age} 歲</p>
                    </div>
                    <div>
                      <div className="flex items-center text-sm text-gray-700 gap-1">
                        <PersonStanding className="h-4 w-4" />
                        <Label className="text-gray-600 mr-2">性別</Label>
                      </div>
                      <p className="text-sm text-gray-700">{user.gender === 'male' ? '男' : '女'}</p>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="flex-shrink-0">
                {editingUser === user.id ? (
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => saveEdit(user.id)}
                      disabled={updateMutation.isPending}
                    >
                      <Save className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={cancelEdit}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => startEdit(user)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDelete(user.id)}
                      disabled={deleteMutation.isPending}
                    >
                      <UserX className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* 分頁 */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-6">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    onClick={(e) => {
                      e.preventDefault()
                      if (currentPage > 1) setCurrentPage(currentPage - 1)
                    }}
                    className={currentPage <= 1 ? 'pointer-events-none opacity-50' : ''}
                  />
                </PaginationItem>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <PaginationItem key={page}>
                    <PaginationLink
                      href="#"
                      onClick={(e) => {
                        e.preventDefault()
                        setCurrentPage(page)
                      }}
                      isActive={currentPage === page}
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                
                <PaginationItem>
                  <PaginationNext
                    href="#"
                    onClick={(e) => {
                      e.preventDefault()
                      if (currentPage < totalPages) setCurrentPage(currentPage + 1)
                    }}
                    className={currentPage >= totalPages ? 'pointer-events-none opacity-50' : ''}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}
      </DashboardCard>
    </div>
  )
}