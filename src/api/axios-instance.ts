import axios from "axios";

// 因 axios 原生沒有 metadata 屬性, 需要自定義屬性來追蹤請求時間
declare module 'axios' {
  interface InternalAxiosRequestConfig {
    metadata?: { 
      startTime: Date
    }
  }
}

// 创建实例时配置默认值
const instance = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000, // 10 秒超時, 防止防止請求無限等待, 超時後會觸發 error 攔截器
  headers: {
    'Content-Type': 'application/json',
  }
});

// request 添加請求攔截器
instance.interceptors.request.use(function (config) {
  // 在发送请求之前做些什么:  
  // 1.檢查是否在瀏覽器環境(防止 SSR 錯誤)
  // 2.本地獲取、認證 token
  // 3.添加請求 ID 用於追蹤
  // 4.打印請求日誌(方便 debug)
  // 5.返回 config
  // 6.打印錯誤日誌(方便 debug)
  // 7.返回錯誤

  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  
  // 性能監控
  config.metadata = { startTime: new Date() };
  
  // 請求日誌
  console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
  return config;
}, function (error) {
  console.error('Request Error:', error);
  return Promise.reject(error);
});

// response 添加响应拦截器 (計算請求耗時 /response.data簡化 /統一格式)
instance.interceptors.response.use(function (response) {
  // 計算請求耗時
  const duration = new Date().getTime() - (response.config.metadata?.startTime?.getTime() || 0);
  console.log(`API Response: ${response.config.method?.toUpperCase()} ${response.config.url} (${duration}ms)`);
  
  // 直接返回 response.data，避免在每個 API 中都要寫 .data
  return response.data;
}, function (error) {
  const duration = new Date().getTime() - (error.config?.metadata?.startTime?.getTime() || 0);
  console.error(`API Error: ${error.config?.method?.toUpperCase()} ${error.config?.url} (${duration}ms)`, error.response?.data);
  
  // 統一處理各式錯誤
  if (error.response) {
    const { status, data } = error.response;
    
    switch (status) {
      case 401:
        // 未授權，清除 token 並跳轉登入
        if (typeof window !== 'undefined') {
          localStorage.removeItem('auth_token');
          // window.location.href = '/login';
        }
        break;
      case 403:
        console.error('權限不足');
        break;
      case 404:
        console.error('資源不存在');
        break;
      case 500:
        console.error('服務器錯誤');
        break;
      default:
        console.error(`API 錯誤 ${status}:`, data?.message || '未知錯誤');
    }
    
    // 返回統一的錯誤格式
    return Promise.reject({
      status,
      message: data?.message || `HTTP ${status} 錯誤`,
      data: data
    });
  } else if (error.request) {
    // 網絡錯誤
    console.error('網絡錯誤：無法連接到服務器');
    return Promise.reject({
      status: 0,
      message: '網絡連接失敗',
      data: null
    });
  } else {
    // 其他錯誤
    console.error('請求配置錯誤:', error.message);
    return Promise.reject({
      status: -1,
      message: error.message || '請求配置錯誤',
      data: null
    });
  }
});

export default instance;