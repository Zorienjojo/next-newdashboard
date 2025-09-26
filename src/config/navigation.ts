import { 
  Home, 
  BarChart3, 
  Users, 
  LucideIcon,
  ShoppingCart,
  Package
} from "lucide-react"

export interface NavItem {
  title: string
  url: string
  icon: LucideIcon
  children?: NavItem[]
  apiEndpoint?: string
}


export const navigationConfig: NavItem[] = [
  {
    title: '首頁',
    url: '/dashboard',
    icon: Home
  },
  {
    title: '用戶管理',
    url: '/users/list',
    icon: Users,
    apiEndpoint: 'users'
  },
  {
    title: '產品管理',
    url: '/products/list',
    icon: Package,
    apiEndpoint: 'products'
  },
  {
    title: '銷售分析',
    url: '#',
    icon: BarChart3,
    children: [
      { 
        title: '購物車分析', 
        url: '/analytics/carts', 
        icon: ShoppingCart,
        apiEndpoint: 'carts'
      }
    ]
  }
]

export const getNavItems = (): NavItem[] => {
  return navigationConfig
}
