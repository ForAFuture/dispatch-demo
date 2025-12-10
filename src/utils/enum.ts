/*
 * @Description: 文件描述
 * @Author: liangyongxiang
 * @Date: 2025-12-03 17:15:57
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-12-05 16:37:01
 */
export const carList = [
  {
    type: '登高照明单元',
    name: '举高车',
    performanceUnit: 'M', // 核心性能-单位
    logicMode: 1, // 逻辑模式 1：有阈值，0：无阈值
  },
  {
    type: '登高照明单元',
    name: '照明车',
    performanceUnit: 'KW',
    logicMode: 0,
  },
  {
    type: '破拆排烟单元',
    name: '排烟车',
    performanceUnit: 'm³/h',
    logicMode: 0,
  },
  {
    type: '作战供水单元',
    name: '泡沫消防车',
    performanceUnit: 'L/s ',
    logicMode: 0,
  },
  {
    type: '作战供水单元',
    name: '水罐消防车',
    performanceUnit: 'L/s ',
    logicMode: 0,
  },
  {
    type: '作战供水单元',
    name: '干粉消防车',
    performanceUnit: 'KG/s ',
    logicMode: 0,
  },
]
