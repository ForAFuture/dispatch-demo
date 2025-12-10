/*
 * @Description: 初始化插槽数据结构
 * @Author: liangyongxiang
 * @Date: 2025-12-03 18:52:18
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-12-09 09:34:12
 */
export default {
  B1: {
    slotId: 1,
    status: false,
    disable: false,
    visible: true,
    isHasUnit: true,
    items: [
      {
        type: '作战供水单元',
        list: [
          {
            name: '水罐消防车',
            carId: '001',
            percent: '0.13',
            performance: '100',
            performanceUnit: 'L/s',
            performanceLabel: '核心性能',
            performanceValue: '13',
            performanceStatus: false, // 性能达标
          },
          // {
          //   name: '泡沫消防车',
          //   carId: '002',
          //   percent: '0.8',
          //   performance: '100',
          //   performanceUnit: 'L/s',
          //   performanceLabel: '核心性能', // 核心性能label
          //   performanceValue: '80', // 核心性能value
          //   performanceStatus: false, // 性能达标
          // },
        ],
      },
      {
        type: '登高照明单元',
        list: [
          // {
          //   carId: '00201',
          //   name: '举高车',
          //   percent: 0.0,
          //   performanceLabel: '核心性能',
          //   performanceValue: '0',
          //   performance: '50',
          //   performanceUnit: 'M',
          //   performanceStatus: false,
          // },
          // {
          //   carId: '00202',
          //   name: '照明车',
          //   percent: 0.5,
          //   performanceLabel: '核心性能',
          //   performanceValue: '70',
          //   performance: '100',
          //   performanceUnit: 'KW',
          //   performanceStatus: false,
          // },
        ],
      },
      {
        type: '破拆排烟单元',
        list: [],
      },
      {
        type: '破拆排烟单元',
        list: [],
      },
    ],
    limit: 0,
    content: '报警人信息',
    type: '1',
    controlType: 'B',
    value: null,
    typeCode: 'B1',
  },
  B2: {
    slotId: 2,
    status: false,
    disable: false,
    visible: true,
    items: [],
    limit: 0,
    content: '确认',
    type: '1',
    controlType: 'B',
    value: null,
    typeCode: 'B2',
  },
}

export const initDatas = {
  pageId: 10,
  businessId: '1000',
  data: [
    {
      slotId: 1,
      status: false,
      disable: false,
      visible: true,
      items: [
        {
          groupType: '作战供水单元',
          performance: { value: 60, unit: 'L/s', calcType: 'sum' },
          type: '水罐消防车',
        },
        {
          groupType: '作战供水单元',
          performance: { value: 30, unit: 'L/s', calcType: 'sum' },
          type: '泡沫消防车',
        },
      ],
      limit: 0,
      content: '',
      type: '1',
      controlType: 'B',
      value: null,
    },
    {
      slotId: 2,
      status: false,
      disable: false,
      visible: true,
      items: [],
      limit: 0,
      content: '',
      type: '1',
      controlType: 'B',
      value: '新增车辆',
    },
  ],
}
