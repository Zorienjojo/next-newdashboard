import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UserInfo {
  firstName: string
}

interface UserStore {
  token: string
  setToken: (token: string) => void
  userInfo: UserInfo
  setUserInfo: (info: UserInfo) => void

  // 服務端渲染 → 客戶端 hydration → 狀態同步問題 (靜態網頁變成動態網頁)
  // 1. 頁面重新整理
  // 2. Next 生成靜態 HTML
  // 3. 瀏覽器顯示 HTML
  // 4. 顯示「Loading...」
  // 5. JavaScript 開始 hydration
  // 6. 等待 hydration 完成
  // 7. 檢查 token：從 localStorage 讀取成功
  // 8. 正常顯示 dashboard
  _hasHydrated: boolean
  setHasHydrated: (state: boolean) => void
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      token: '',
      setToken: (token: string) => set(() => ({ token })),
      
      userInfo: {
        firstName: ''
      },
      setUserInfo: (info: UserInfo) => set( () => ({ userInfo: info}) ),
      
      _hasHydrated: false,
      setHasHydrated: (state: boolean) => set(() => ({ _hasHydrated: state })),
    }),
    {
      name:'user',
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true) // 完成 hydration 後設為 true
      },
    }
  )
)