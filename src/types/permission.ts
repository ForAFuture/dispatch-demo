/*
 * @Description: 文件描述
 * @Author: liangyongxiang
 * @Date: 2025-11-25 16:34:19
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-11-25 16:34:29
 */
// 权限类型
export type Permission = string | string[]

// 角色类型
export type Role = string | string[]

// 权限检查选项
export interface PermissionOptions {
  permission?: Permission
  role?: Role
  mode?: 'or' | 'and' // 多个权限时的判断模式
}
