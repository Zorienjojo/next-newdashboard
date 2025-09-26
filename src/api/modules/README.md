# API 模組化結構說明

## 📁 目錄結構
```
src/api/
├── index.ts              # Axios 實例 + 攔截器
├── types/                # 類型定義
│   ├── index.ts
│   ├── user.ts
│   ├── product.ts
│   └── common.ts
├── modules/              # 功能模組
│   ├── auth/            # 認證模組
│   │   ├── index.ts
│   │   └── types.ts
│   ├── users/           # 用戶模組
│   │   ├── index.ts
│   │   ├── types.ts
│   │   └── mock.ts
│   ├── products/        # 產品模組
│   │   ├── index.ts
│   │   └── types.ts
│   └── analytics/       # 分析模組
│       ├── index.ts
│       └── types.ts
├── hooks/               # React Query Hooks
│   ├── index.ts
│   ├── auth.ts
│   ├── users.ts
│   └── products.ts
└── utils/               # 工具函數
    ├── index.ts
    └── error-handler.ts
```

## 🎯 設計原則
1. **單一職責**：每個模組只負責一個功能領域
2. **類型安全**：每個模組都有對應的類型定義
3. **統一接口**：所有模組都遵循相同的 API 設計模式
4. **易於測試**：每個模組都可以獨立測試
5. **易於維護**：修改一個功能不會影響其他模組

