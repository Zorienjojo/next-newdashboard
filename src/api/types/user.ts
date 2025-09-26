// 用戶相關類型定義

// 完整用戶類型（看 DummyJSON 的資料格式）
export interface User {
  id: number
  firstName: string
  lastName: string
  age: number
  gender: string
  email: string
  phone: string
  username: string
  password: string
  birthDate: string
  image: string
  address: {
    address: string
    city: string
    coordinates: {
      lat: number
      lng: number
    }
    postalCode: string
    state: string
  }
  bank: {
    cardExpire: string
    cardNumber: string
    cardType: string
    currency: string
    iban: string
  }
  company: {
    department: string
    name: string
    title: string
  }
}

// 簡化用戶類型（用於 CRUD 操作）
export interface SimpleUser {
  id: number
  firstName: string
  lastName: string
  email: string
  phone: string
  age: number
  gender: 'male' | 'female'
  username: string
  image: string
}

// 用戶表單類型 
export interface UserForm {
  firstName: string
  lastName: string
  email: string
  phone: string
  age: string
  gender: 'male' | 'female'
}
