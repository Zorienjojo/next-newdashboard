import { z } from "zod"

// ==========================================
// 定義基本驗證
// ==========================================

// 用戶名驗證規則
const usernameValidation = z
  .string()
  .min(1, '請輸入用戶名')
  .min(3, '用戶名至少需要 3 個字符')
  .regex(/^[a-zA-Z0-9_]+$/, '用戶名只能包含字母、數字和下劃線')
  .max(20, '用戶名不能超過 20 個字符')

// 基本密碼驗證（登入）
const basicPasswordValidation = z
  .string()
  .min(1, '請輸入密碼')
  .min(6, '密碼至少需要 6 個字符')
  .max(100, '密碼不能超過 100 個字符')

// 電子郵件驗證
const emailValidation = z
  .string()
  .min(1, '請輸入電子郵件地址')
  .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, '請輸入有效的電子郵件地址')
  .max(100, '電子郵件不能超過 100 個字符')

// ==========================================
// 組合基礎規則創建 Schema
// ==========================================
/**
 * 登入表單-用戶登入時驗證帳密
 */
export const loginSchema = z.object({
  username: usernameValidation,
  password: basicPasswordValidation
})

/**
 * 忘記密碼表單驗證-發送密碼重置郵件的驗證
 */
export const forgotPasswordSchema = z.object({
  email: emailValidation
})


// =========================================
// TypeScript 類型導出
// =========================================
/**
 * 從 Zod Schema 自動生成的 TypeScript 類型
 */
export type LoginFormData = z.infer<typeof loginSchema>
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>
