"use client"

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5 * 60 * 1000,       // 5 分鐘內不主動重新請求
        gcTime: 10 * 60 * 1000,         // 10 分鐘內如果元件又用到這個 query，會直接拿 cache，不用重抓
        retry: 1,                       // 請求失敗時，自動重試1次，失敗就回傳error
        refetchOnWindowFocus: false,    // 切回視窗不自動刷新，避免 API 壓力過大
      },
    },
  }))

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}
