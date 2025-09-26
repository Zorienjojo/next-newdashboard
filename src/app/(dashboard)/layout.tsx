"use client"

import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { AppLayout } from "@/components/ui/app-layout"
import { useUserStore } from "@/store/authStore"
import NotFound from './not-found'

// 統一管理路由配置 
const routeConfig = {
  '/dashboard': '首頁',
  '/users/list': '用戶管理',
  '/products/list': '產品管理',
  '/analytics/carts': '購物車分析'
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { token, _hasHydrated } = useUserStore()
  const router = useRouter()
  const pathname = usePathname()

  // 從統一配置獲取標題
  const title = routeConfig[pathname as keyof typeof routeConfig]

  useEffect(() => {
    if (_hasHydrated && !token) {
      router.push('/login')
    }
  }, [token, _hasHydrated, router])
  
  // 等待 hydration 完成
  if (!_hasHydrated) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    )
  }
  
  // hydration 完成但沒有 token，不顯示內容
  if (!token) {
    return null
  }
  
  // 如果不是有效路由，則顯示 404 頁面
  if (!title) {
    return (
      <AppLayout title="頁面未找到">
        <NotFound />
      </AppLayout>
    )
  }
  
  return (
    <AppLayout title={title}>
      {children}
    </AppLayout>
  )
}
