/*
 * @Description: 文件描述
 * @Author: liangyongxiang
 * @Date: 2025-11-25 16:13:09
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-11-26 14:47:59
 */
// 响应数据通用接口
export interface ApiResponse<T = any> {
  code: number
  data: T
  message: string
}

// 分页请求参数接口
export interface PaginationParams {
  page: number
  pageSize: number
}

// 分页响应数据接口
export interface PaginationResponse<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}
