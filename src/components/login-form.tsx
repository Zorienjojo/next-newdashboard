"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useUserStore } from "@/store/authStore"
import { authApi } from "@/api/modules/auth"
import { loginSchema, forgotPasswordSchema, type LoginFormData, type ForgotPasswordFormData } from "@/schemas/auth"

export function LoginForm({className, ...props}: React.ComponentProps<"div">) {
  const [isLoading, setIsLoading] = useState(false)
  const [showForgotPassword, setShowForgotPassword] = useState(false)
  const [forgotPasswordSent, setForgotPasswordSent] = useState(false)
  // ♦︎ 服務器端和客戶端狀態要一致, 避免 store 未完全初始化時使用狀態, 而導致 hydration mismatch錯誤
  const [isMounted, setIsMounted] = useState(false)
  const { setToken, setUserInfo, _hasHydrated } = useUserStore()
  const router = useRouter()
  
  // 使用 React Hook Form + Zod
  // 登入表單
  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange'  //輸入時驗證
  })

  // 忘記密碼表單
  const forgotPasswordForm = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: 'onChange'
  })

  // ♦︎ 讓組件已在瀏覽器中掛載
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // ♦︎ 如果還沒 hydration 完成，顯示載入狀態
  if (!isMounted || !_hasHydrated) {
    return (
      <div className={cn("flex flex-col gap-6", className)} {...props}>
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-xl">Loading...</CardTitle>
          </CardHeader>
        </Card>
      </div>
    )
  }

  // 登入提交處理
  const onLoginSubmit = async (data: LoginFormData) => {
    try {
      setIsLoading(true)
      const userData = await authApi.login(data)
      console.log('完整的登入 API 回應:', userData)
    
      const token = userData.accessToken
      console.log('JWT Token:', token)
      
      setToken(token)
      setUserInfo({ firstName: userData.firstName || userData.username || 'User' })
      
      // 登入成功後直接跳轉到 dashboard
      router.push('/dashboard')
      
    } catch (error) {
      loginForm.setError('root', {
        message: error instanceof Error ? error.message : "帳號或密碼有誤, 請重新嘗試"
      })
    } finally {
      setIsLoading(false)
    }
  }

  // 忘記密碼提交處理
  const onForgotPasswordSubmit = async (data: ForgotPasswordFormData) => {
    try {
      setIsLoading(true)
      // 模擬 API 調用
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log('發送重置密碼郵件到:', data.email)
      
      setForgotPasswordSent(true)
    } catch (error) {
      forgotPasswordForm.setError('root', {
        message: error instanceof Error ? error.message : "發送失敗, 請稍後再試"
      })
    } finally {
      setIsLoading(false)
    }
  }

  // 返回登入表單
  const handleBackToLogin = () => {
    setShowForgotPassword(false)
    setForgotPasswordSent(false)
    forgotPasswordForm.reset()
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">
            {showForgotPassword ? '忘記密碼' : 'Welcome'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* 沒有忘記密碼就顯示登入表單/ 忘記密碼就顯示忘記密碼表單 */}
          {!showForgotPassword ? (
            // 登入表單
            <form onSubmit={loginForm.handleSubmit(onLoginSubmit)}>
              <div className="grid gap-6">
                {/* 全局錯誤顯示 只有變化的字段會重新渲染 */}
                {loginForm.formState.errors.root && (
                  <div className="p-3 text-sm text-center text-red-600 bg-red-50 border border-red-200 rounded-md">
                    {loginForm.formState.errors.root.message}
                  </div>
                )}
                
                {/* 登入表單 */}
                <div className="grid gap-6">
                  <div className="grid gap-3">
                    <Label htmlFor="username">用戶名</Label>
                    <Input
                      id="username"
                      type="text"
                      placeholder="請輸入用戶名"
                      {...loginForm.register('username')} 
                    />
                    {loginForm.formState.errors.username && (
                      <p className="text-sm text-red-600">{loginForm.formState.errors.username.message}</p>
                    )}
                  </div>
                  <div className="grid gap-3">
                    <div className="flex items-center">
                      <Label htmlFor="password">密碼</Label>
                      <button
                        type="button"
                        onClick={() => setShowForgotPassword(true)}
                        className="ml-auto text-sm underline-offset-4 hover:underline text-blue-600"
                      >
                        忘記密碼？
                      </button>
                    </div>
                    <Input 
                      id="password" 
                      type="password" 
                      placeholder="請輸入密碼"
                      {...loginForm.register('password')}
                    />
                    {loginForm.formState.errors.password && (
                      <p className="text-sm text-red-600">{loginForm.formState.errors.password.message}</p>
                    )}
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full" 
                    disabled={isLoading || !loginForm.formState.isValid}
                  >
                    {isLoading ? "登入中..." : "登入"}
                  </Button>
                </div>
                
                <div className="text-center text-sm">
                  還沒有帳號？{" "}
                  <a href="#" className="underline underline-offset-4">
                    註冊
                  </a>
                </div>
              </div>
            </form>
          ) : (
            // 忘記密碼表單
            <div>
              {!forgotPasswordSent ? (
                <form onSubmit={forgotPasswordForm.handleSubmit(onForgotPasswordSubmit)}>
                  <div className="grid gap-6">
                    {/* 全局錯誤顯示 */}
                    {forgotPasswordForm.formState.errors.root && (
                      <div className="p-3 text-sm text-center text-red-600 bg-red-50 border border-red-200 rounded-md">
                        {forgotPasswordForm.formState.errors.root.message}
                      </div>
                    )}
                    
                    {/* 說明文字 */}
                    <div className="text-center text-sm text-gray-600">
                      <span className="block">請輸入您的電子郵件地址</span>
                      <span className="block">我們將發送重置密碼的連結給您</span>
                    </div>
                    
                    {/* 電子郵件輸入 */}
                    <div className="grid gap-3">
                      <Label htmlFor="email">電子郵件</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="請輸入您的電子郵件"
                        {...forgotPasswordForm.register('email')}
                      />
                      {forgotPasswordForm.formState.errors.email && (
                        <p className="text-sm text-red-600">{forgotPasswordForm.formState.errors.email.message}</p>
                      )}
                    </div>
                    
                    {/* 按鈕區域 */}
                    <div className="grid gap-3">
                      <Button 
                        type="submit" 
                        className="w-full" 
                        disabled={isLoading || !forgotPasswordForm.formState.isValid}
                      >
                        {isLoading ? "發送中..." : "發送重置郵件"}
                      </Button>
                      
                      <Button 
                        type="button" 
                        variant="outline"
                        className="w-full" 
                        onClick={handleBackToLogin}
                        disabled={isLoading}
                      >
                        返回登入
                      </Button>
                    </div>
                  </div>
                </form>
              ) : (
                // 發送成功頁面
                <div className="grid gap-6 text-center">
                  <div className="p-4 text-sm text-green-600 bg-green-50 border border-green-200 rounded-md">
                    <div className="font-medium mb-2">郵件已發送！</div>
                    <div>
                      <span className="block">已經向您的電子郵件發送了重置密碼的連結</span>
                      <span className="block">請檢查您的信箱。</span>
                    </div>
                  </div>
                  
                  <div className="text-sm text-gray-600">
                    <span className="block">沒有收到郵件？</span>
                    <span className="block">請檢查您的垃圾郵件資料夾，或稍後再試。</span>
                  </div>
                  
                  <Button 
                    type="button"
                    variant="outline"
                    className="w-full" 
                    onClick={handleBackToLogin}
                  >
                    返回登入
                  </Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="text-muted-foreground text-center text-xs">
        點擊繼續即表示您同意我們的 <a href="#" className="underline underline-offset-4">服務條款</a>{" "}和 <a href="#" className="underline underline-offset-4">隱私政策</a>。
      </div>
    </div>
  )
}
