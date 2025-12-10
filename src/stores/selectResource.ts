/*
 * @Description: 文件描述
 * @Author: liangyongxiang
 * @Date: 2025-12-05 15:47:55
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-12-09 16:41:42
 */
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
type SelectData = {
  [key: string]: any
}

export const useSelectStore = defineStore('selectResource', () => {
  const selectData = ref<SelectData[]>([])

  // 添加
  const addSelectData = (data: SelectData) => {
    if (selectData.value) {
      selectData.value.push(data)
    }
  }

  // 删除
  const delSelectData = (data: SelectData) => {
    if (selectData.value) {
      selectData.value = selectData.value.filter((item) => item.carId !== data.carId)
    }
  }

  // 清空
  const clearSelectData = () => {
    selectData.value = []
  }

  return { selectData, addSelectData, delSelectData, clearSelectData }
})
