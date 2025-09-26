"use client"

import { DashboardCard } from "@/components/ui/dashboard-card"
import { CategoryChart } from "@/components/charts/category-chart"
import { PriceTrendChart } from "@/components/charts/price-trend-chart"
import { Users, Package, FileText, DollarSign } from "lucide-react"
import { useQueryData } from "@/api/hooks/common"
import { Product, SimpleUser, Post } from "@/api/types"

export default function Page() {
  // 使用useQueryData hook 獲取數據（並行請求）
  const products = useQueryData<Product>('products')
  const users = useQueryData<SimpleUser>('users')
  const posts = useQueryData<Post>('posts')

  // 整理載入狀態
  const isLoading = products.loading || users.loading || posts.loading
  
  // 整理錯誤狀態
  const error = products.error || users.error || posts.error

  console.log('products.data', products.data);
  console.log('users.data', users.data);
  console.log('posts.data', posts.data);
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">載入中...</div>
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

  if (!products.data || !users.data || !posts.data) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">無數據</div>
      </div>
    )
  }

  // 計算總產品數量
  const totalProducts = products.data.length

  // 計算平均價格
  const averageProductPrice = products.data.reduce((sum, product) => sum + product.price, 0) / totalProducts
  
  // 圓餅圖：計算產品分類分佈
  const categoryDistribution = products.data.reduce((acc, product) => {
    acc[product.category] = (acc[product.category] || 0) + 1
    return acc
  }, {} as Record<string, number>) //斷言:鍵值對為字串和數字

  // 線條圖：計算各類產品的平均價格
  const categoryPrices: Record<string, number[]> = {}
  products.data.forEach(product => {
    // 如果分類不存在，則初始化為空陣列
    if (!categoryPrices[product.category]) {
      categoryPrices[product.category] = []
    }
    // 把價格加到對應分類的陣列中
    categoryPrices[product.category].push(product.price)
  })

  const priceTrend = Object.entries(categoryPrices).map(([category, prices]) => ({
    category,
    averagePrice: Math.round((prices.reduce((sum, price) => sum + price, 0) / prices.length) * 100) / 100
  }))



  return (
    <div className="space-y-6">
      {/* 4 張統計卡片 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* 總用戶數 */}
        <DashboardCard
          icon={<Users className="h-5 w-5" />}
          title="總用戶數"
          description="註冊用戶總數"
          value={users.data.length.toString()}
        />

        {/* 產品總數 */}
        <DashboardCard
          icon={<Package className="h-5 w-5" />}
          title="產品總數"
          description="平台產品數量"
          value={totalProducts.toString()}
        />

        {/* 貼文總數 */}
        <DashboardCard
          icon={<FileText className="h-5 w-5" />}
          title="貼文總數"
          description="用戶發布的貼文"
          value={posts.data.length.toString()}
        />

        {/* 平均價格 */}
        <DashboardCard
          icon={<DollarSign className="h-5 w-5" />}
          title="平均價格"
          description="產品平均價格"
          value={`$${Math.round(averageProductPrice * 100) / 100}`}
        />
      </div>

      {/* 2 個圖表 - 並排顯示 */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* 產品分類圓餅圖*/}
        <DashboardCard
          title="產品分類分佈"
          description="各分類產品數量統計"
        >
          <CategoryChart data={categoryDistribution} />
        </DashboardCard>

        {/* 產品價格趨勢長條圖 */}
        <DashboardCard
          title="產品價格趨勢"
          description="各分類平均價格"
        >
          <PriceTrendChart data={priceTrend} />
        </DashboardCard>
        
      </div>
    </div>
  )
}
