/*
 * @Description: 权限指令
 * @Author: liangyongxiang
 * @Date: 2025-11-25 16:36:30
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-11-26 16:28:54
 */
import type { App, Directive, DirectiveBinding } from 'vue'
import type { PermissionOptions } from '@/types/permission'
import { checkPermission } from '@/utils/permission'

const permission: Directive = {
  mounted(el: HTMLElement, binding: DirectiveBinding<PermissionOptions>) {
    const { permission, role, mode } = binding.value || {}
    console.log('permission', permission, role, mode)

    if (!checkPermission(permission, role, mode)) {
      // 没有权限时隐藏元素
      el.style.display = 'none'
      // 或者直接移除元素
      // el.parentNode?.removeChild(el)
    }
  },

  updated(el: HTMLElement, binding: DirectiveBinding<PermissionOptions>) {
    const { permission, role, mode } = binding.value || {}

    if (!checkPermission(permission, role, mode)) {
      el.style.display = 'none'
    } else {
      el.style.display = ''
    }
  },
}

export default {
  install(app: App) {
    app.directive('permission', permission)
  },
}
