"use client"

import { useQueryData } from "@/api/hooks/common"
import Image from "next/image"
import { Product } from "@/api/types/product"
import { DashboardCard } from "@/components/ui/dashboard-card"
import { Package, DollarSign, Star, AlertTriangle } from "lucide-react"
import { Pagination, PaginationContent, PaginationItem, PaginationPrevious, PaginationNext, PaginationLink } from "@/components/ui/pagination"
import { useState } from "react"

export default function ProductsListPage() {
  const { data: products, loading, error, refetch } = useQueryData<Product>('products')
  
  // 分頁狀態
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 15

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">載入產品數據中...</div>
      </div>
    )
  }

  if (error || !products) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-red-500">載入失敗: {error}</div>
        <button 
          onClick={refetch}
          className="ml-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          重新載入
        </button>
      </div>
    )
  }

  // 分頁計算
  const totalPages = Math.ceil(products.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedProducts = products.slice(startIndex, startIndex + itemsPerPage)

  const productStats = {
    total: products.length,
    averagePrice: products.reduce((sum, p) => sum + p.price, 0) / products.length,
    lowStock: products.filter(p => p.stock < 50).length,       //過濾庫存不足50筆
    averageRating: products.reduce((sum, p) => sum + p.rating, 0) / products.length
  }
  console.log('productStats', productStats);
  

  return (
    <div className="space-y-6">
      {/* 統計卡片 */}
      <div className="grid gap-4 md:grid-cols-4">
        <DashboardCard
          icon={<Package className="h-5 w-5" />}
          title="產品總數"
          description="平台產品數量"
          value={productStats.total.toString()}
        />

        <DashboardCard
          icon={<DollarSign className="h-5 w-5" />}
          title="平均價格"
          description="產品平均價格"
          value={`$${productStats.averagePrice.toFixed(2)}`}
        />

        <DashboardCard
          icon={<AlertTriangle className="h-5 w-5" />}
          title="低庫存警告"
          description="庫存不足的產品"
          value={productStats.lowStock.toString()}
        />

        <DashboardCard
          icon={<Star className="h-5 w-5" />}
          title="平均評分"
          description="產品平均評分"
          value={productStats.averageRating.toFixed(1)}
        />
      </div>

      {/* 產品列表 */}
      <DashboardCard
        className="shadow-md border-gray-200"
        title="產品列表"
        description={`顯示 ${paginatedProducts.length} 個產品，總共 ${products.length} 個產品`}
      >
        <div className="space-y-4">
          {paginatedProducts.map((product) => (
            <div key={product.id} className="flex items-center space-x-4 p-4 border rounded-lg">
              <Image 
                src={product.thumbnail}
                alt={product.title}
                width={64}
                height={64}
                className="w-16 h-16 object-cover rounded"
              />
              <div className="flex-1">
                <h3 className="font-medium">{product.title}</h3>
                <p className="text-sm text-gray-600">{product.category}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="text-sm font-medium">${product.price}</span>
                  <span className="text-sm text-gray-500">庫存: {product.stock}</span>
                  <span className="text-sm text-gray-500">評分: {product.rating}</span>
                </div>
              </div>
              <div className={`px-2 py-1 rounded text-xs ${
                product.stock < 50 
                  ? 'bg-red-100 text-red-800' 
                  : 'bg-green-100 text-green-800'
              }`}>
                {product.stock < 50 ? '低庫存' : '庫存充足'}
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
