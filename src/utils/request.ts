import axios from 'axios'
import { ElMessage } from 'element-plus'

// 创建request实例
const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '/api', // 统一路径前缀,接口的基础地址,每个请求只写后半段
  timeout: 10000, // 超时限制
})

// 请求拦截器：统一加token
request.interceptors.request.use(
  // 请求拦截器收到config（请求配置对象，包含url、method、headers等）
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// 响应拦截器：统一解包+处理错误
request.interceptors.response.use(
  // 响应拦截器收到response（响应对象，包含status、data、headers等）
  (response) => response.data, // 拦截器返回的是一个数据本身
  (error) => {
    // 401：过期了，清除token+跳登陆页 且 这个请求不是发往/auth/*的接口（即注册或登录）
    if (error.response?.status === 401 && !error.config?.url?.includes('/auth')) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    ElMessage.error(error.response?.data?.message || '请求失败')
    return Promise.reject(error)
  },
)

export default request
