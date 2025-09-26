"use client"

import { DashboardCard } from "@/components/ui/dashboard-card"
import { useQueryData } from "@/api/hooks/common"
import { Cart } from "@/api/types/common"
import { ShoppingCart, Package, DollarSign, TrendingUp } from "lucide-react"
import { Pagination, PaginationContent, PaginationItem, PaginationPrevious, PaginationNext, PaginationLink } from "@/components/ui/pagination"
import { useState } from "react"


export default function CartsAnalyticsPage() {
  const { data: carts, loading, error } = useQueryData<Cart>('carts')

  // 斷言確保 carts 是 Cart[] 類型
  const cartsData = carts as Cart[] | null

  console.log('cartsData', cartsData);

  // 分頁狀態
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 15

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">載入購物車數據中...</div>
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

  if (!cartsData || cartsData.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">無購物車數據</div>
      </div>
    )
  }

  // 分頁計算
  const totalPages = Math.ceil(cartsData.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedCarts = cartsData.slice(startIndex, startIndex + itemsPerPage)

  // 計算購物車統計
  const totalCarts = cartsData.length
  const totalProducts = cartsData.reduce((sum, cart) => sum + cart.totalProducts, 0)
  const totalQuantity = cartsData.reduce((sum, cart) => sum + cart.totalQuantity, 0)
  const averageCartValue = totalCarts > 0 ? cartsData.reduce((sum, cart) => sum + cart.discountedTotal, 0) / totalCarts : 0

  return (
    <div className="space-y-6">
      {/* 購物車統計卡片 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          icon={<ShoppingCart className="h-5 w-5" />}
          title="購物車總數"
          description="用戶購物車數量"
          value={totalCarts.toString()}
        />

        <DashboardCard
          icon={<Package className="h-5 w-5" />}
          title="商品種類總數"
          description="所有購物車中的商品種類總數"
          value={totalProducts.toString()}
        />

        <DashboardCard
          icon={<TrendingUp className="h-5 w-5" />}
          title="商品數量"
          description="購物車中的商品總數量"
          value={totalQuantity.toString()}
        />

        <DashboardCard
          icon={<DollarSign className="h-5 w-5" />}
          title="平均折扣金額"
          description="每個購物車的平均折扣後金額"
          value={`$${Math.round(averageCartValue * 100) / 100}`}
        />
      </div>

      {/* 購物車列表 */}
      <DashboardCard
        title="購物車詳情"
        description={`顯示 ${paginatedCarts.length} 個購物車，總共 ${cartsData.length} 個購物車`}
      >
        <div className="space-y-4">
          {paginatedCarts.map((cart) => (
            <div key={cart.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h3 className="font-medium">購物車 #{cart.id}</h3>
                <p className="text-sm text-gray-600">
                  用戶 ID: {cart.userId} | {cart.totalProducts} 種商品 | {cart.totalQuantity} 件
                </p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold">${cart.discountedTotal}</div>
                <div className="text-sm text-gray-500 line-through">${cart.total}</div>
              </div>
            </div>
          ))}
        </div>
      </DashboardCard>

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

    </div>
  )
}
