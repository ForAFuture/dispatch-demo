/*
 * @Description: 文件描述
 * @Author: liangyongxiang
 * @Date: 2025-11-26 13:38:37
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-12-09 17:44:14
 */
// 专门获取Hash中的参数
export const getHashParamItem = (key: string, url?: string): string | null => {
  let hash = ''

  if (url) {
    const urlObj = new URL(url)
    hash = urlObj.hash
  } else {
    hash = window.location.hash
  }

  const hashIndex = hash.indexOf('?')
  if (hashIndex === -1) return null

  const hashParams = hash.substring(hashIndex + 1)
  const params = new URLSearchParams(hashParams)
  return params.get(key)
}

// 获取所有参数（包括search和hash）
export const getParamItem = (key: string, url?: string): string | null => {
  // 先检查普通search参数
  let searchString = ''

  if (url) {
    const urlObj = new URL(url)
    searchString = urlObj.search
  } else {
    searchString = window.location.search
  }

  const searchParams = new URLSearchParams(searchString)
  const searchValue = searchParams.get(key)
  if (searchValue) return searchValue

  // 如果search中没有，检查hash中的参数
  return getHashParamItem(key, url)
}

// 返回随机id
export const randomUUID = () => {
  return 'xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16)
  })
}

// 防抖
export const debounce = <T extends (...args: any[]) => any>(fn: T, delay = 500) => {
  let timer: ReturnType<typeof setTimeout> | null = null
  return (...args: Parameters<T>) => {
    if (timer) {
      clearTimeout(timer)
    }
    timer = setTimeout(() => {
      fn(...args)
    }, delay)
  }
}

// 时间格式化
export const formatDate = (date: Date, fmt: string = 'yyyy-MM-dd hh:mm:ss') => {
  if (!date) return ''
  if (/(y+)/.test(fmt)) {
    fmt = fmt.replace(RegExp.$1, (date.getFullYear() + '').substr(4 - RegExp.$1.length))
  }
  const o: { [key: string]: number } = {
    'M+': date.getMonth() + 1,
    'd+': date.getDate(),
    'h+': date.getHours(),
    'm+': date.getMinutes(),
    's+': date.getSeconds(),
  }
  for (const k in o) {
    if (new RegExp(`(${k})`).test(fmt)) {
      const str = o[k] + ''
      fmt = fmt.replace(RegExp.$1, RegExp.$1.length === 1 ? str : ('00' + str).substr(str.length))
    }
  }
  return fmt
}
