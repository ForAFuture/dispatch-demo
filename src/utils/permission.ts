/*
 * @Description: 文件描述
 * @Author: liangyongxiang
 * @Date: 2025-11-25 16:32:32
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-11-25 16:34:51
 */
import type { Permission, Role } from '@/types/permission'

// 获取用户权限列表
export const getUserPermissions = (): string[] => {
  // 这里从localStorage或store中获取用户权限
  const permissions = localStorage.getItem('permissions')
  return permissions ? JSON.parse(permissions) : []
}

// 获取用户角色列表
export const getUserRoles = (): string[] => {
  // 这里从localStorage或store中获取用户角色
  const roles = localStorage.getItem('roles')
  return roles ? JSON.parse(roles) : []
}

// 检查是否有权限
export const hasPermission = (permission: Permission, userPermissions?: string[]): boolean => {
  const permissions = userPermissions || getUserPermissions()

  if (Array.isArray(permission)) {
    return permission.some((p) => permissions.includes(p))
  }

  return permissions.includes(permission)
}

// 检查是否有角色
export const hasRole = (role: Role, userRoles?: string[]): boolean => {
  const roles = userRoles || getUserRoles()

  if (Array.isArray(role)) {
    return role.some((r) => roles.includes(r))
  }

  return roles.includes(role)
}

// 检查权限和角色
export const checkPermission = (
  permission?: Permission,
  role?: Role,
  mode: 'or' | 'and' = 'or',
): boolean => {
  const hasPerm = permission ? hasPermission(permission) : true
  const hasRol = role ? hasRole(role) : true

  return mode === 'or' ? hasPerm || hasRol : hasPerm && hasRol
}
