/*
 * @Description: 文件描述
 * @Author: liangyongxiang
 * @Date: 2025-11-25 16:22:09
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-12-04 11:12:03
 */
import request from '@/api/request'
import type { ApiResponse, PaginationParams } from '@/types/api'

// 用户信息接口
export interface UserInfo {
  id: number
  username: string
  email: string
  avatar?: string
}

// 获取用户列表
export const getUserList = (params: PaginationParams) => {
  return request<ApiResponse<UserInfo[]>>({
    url: '/users',
    method: 'get',
    params,
  })
}

// 获取用户详情
export const getUserDetail = (id: number) => {
  return request<ApiResponse<UserInfo>>({
    url: `/users/${id}`,
    method: 'get',
  })
}

// 创建用户
export const createUser = (data: Omit<UserInfo, 'id'>) => {
  return request<ApiResponse<UserInfo>>({
    url: '/users',
    method: 'post',
    data,
  })
}

// 更新用户
export const updateUser = (id: number, data: Partial<UserInfo>) => {
  return request<ApiResponse<UserInfo>>({
    url: `/users/${id}`,
    method: 'put',
    data,
  })
}

// 删除用户
export const deleteUser = (id: number) => {
  return request<ApiResponse<null>>({
    url: `/users/${id}`,
    method: 'delete',
  })
}

// 处警load接口
export const loadInfo = () => {
  return request<ApiResponse<null>>({
    url: `/load/api/resource/v2/load?pageId=10&businessId=1000`,
    method: 'get',
  })
}
// /api/process/dispatch
export const dispatch = (data: any) => {
  return request<ApiResponse<null>>({
    url: `/load/api/process/dispatch`,
    method: 'post',
    data,
  })
}
