/*
 * @Description: 文件描述
 * @Author: liangyongxiang
 * @Date: 2025-12-05 15:47:55
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-12-05 16:25:09
 */
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
interface AlarmItem {
  controlType: string
  slotId: string
  [key: string]: any // 允许其他属性
}

export const useCarsStore = defineStore('recommendAlarmList', () => {
  const originPageData = ref() // 页面初始结构数据
  const pageData = ref() // 格式化初始数据

  // 设置初始数据
  const setOriginPageData = (obj: any) => {
    originPageData.value = obj
    pageData.value = handle()
  }

  // 格式化初始数据
  const handle = () => {
    const obj: Record<string, AlarmItem> = {}
    originPageData.value.forEach((item: any) => {
      if (!obj[item.controlType + item.slotId]) {
        obj[item.controlType + item.slotId] = item
      }
    })
    return obj
  }

  // 更新源数据
  // const updateOriginPageData = (obj: any) => {

  // }

  return { originPageData, setOriginPageData, pageData }
})
