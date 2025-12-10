/*
 * @Description: 文件描述
 * @Author: liangyongxiang
 * @Date: 2025-11-25 16:11:27
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-12-05 16:12:15
 */
import axios from 'axios'
import type { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios'

// 创建axios实例
const service: AxiosInstance = axios.create({
  baseURL: '', //import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 请求拦截器
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 在这里可以添加token等认证信息
    const token = localStorage.getItem('token')
    if (token && config.headers) {
      config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// 响应拦截器
service.interceptors.response.use(
  (response: AxiosResponse) => {
    // 这里可以对响应数据做统一处理
    const res = response
    if (res.data.code && res.data.code !== 200) {
      // 处理错误码
      return Promise.reject(new Error(res.data.message || 'Error'))
    }
    return res
  },
  (error) => {
    // 处理错误响应
    console.error('Request Error:', error)
    return Promise.reject(error)
  },
)

export default service
