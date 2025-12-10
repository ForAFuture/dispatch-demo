<!--
 * @Description: 处警（推荐清单）
 * @Author: liangyongxiang
 * @Date: 2025-11-28 11:15:34
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-12-08 13:35:02
-->
<template>
  <div class="ai-alarm-list" @click="pageClickHandle($event)">
    <!-- A类插槽 -->
    <div class="type-slot" v-if="isHasUnit">
      <div class="type-value">
        <el-button class="add-btn" type="primary" @click="addCarHandle">新增车辆</el-button>
      </div>
      <div class="content" v-for="(item, index) in sourceDatas" :key="index">
        <template v-if="item.list.length">
          <div class="unit-name">{{ item.groupType }}</div>
          <div class="car-box">
            <div class="car-item" v-for="(car, carIndex) in item.list" :key="carIndex">
              <div class="car-name">{{ car.type }}</div>
              <el-progress
                class="progress-bar"
                :stroke-width="24"
                :percentage="((car.performance.currentValue || 0) / car.performance.value) * 100"
                color="#409EFF"
              />
              <div class="desc">
                <span>核心性能：</span>
                <span class="performance-value">{{ car.performance.currentValue || 0 }}/</span>
                <span v-if="!car.editing"
                  >{{ car.performance.value }}{{ car.performance.unit }}</span
                >
                <span v-if="car.editing">
                  <el-input
                    class="performance-input"
                    v-model.number="car.performance.value"
                    @keydown="keydownHandle($event, car)"
                  ></el-input>
                  {{ car.performance.unit }}
                </span>
              </div>
              <div class="edit">
                <el-icon :size="20" class="edit-icon" @click="editCarHandle(car)"><Edit /></el-icon>
                <el-icon :size="20" class="edit-icon" @click="deleteHandle(carIndex, item)"
                  ><Delete
                /></el-icon>
              </div>
              <div v-if="car.performanceStatus" class="status">性能达标</div>
            </div>
          </div>
        </template>
      </div>
    </div>
    <!-- 不展示单元 -->
    <div class="type-slot" v-if="!isHasUnit">
      <div class="type-value">
        <el-button class="add-btn" type="primary" @click="addCarHandle">新增车辆</el-button>
      </div>
      <div class="content">
        <div class="car-box" v-if="sourceDatas?.length">
          <div class="car-item" v-for="(car, index) in sourceDatas" :key="car.carTypeId">
            <div class="car-name">{{ car.type }}</div>
            <el-progress
              class="progress-bar"
              :stroke-width="24"
              :percentage="((car.performance.currentValue || 0) / car.performance.value) * 100"
              color="#409EFF"
            />
            <div class="desc">
              <span>核心性能：</span>
              <span class="performance-value">{{ car.performance.currentValue || 0 }}/</span>
              <span v-if="!car.editing">{{ car.performance.value }}{{ car.performance.unit }}</span>
              <span v-if="car.editing">
                <span ref="performanceInputRef">
                  <el-input
                    class="performance-input"
                    v-model.number="car.performance.value"
                    @keydown="keydownHandle($event, car)"
                  ></el-input>
                </span>
                {{ car.performance.unit }}
              </span>
            </div>
            <div class="edit">
              <span ref="editIconRef">
                <el-icon :size="20" class="edit-icon" @click="editCarHandle(car)"><Edit /></el-icon>
              </span>
              <el-icon :size="20" class="edit-icon" @click="deleteHandle(index, '')"
                ><Delete
              /></el-icon>
            </div>
            <div v-if="car.performanceStatus" class="status">性能达标</div>
          </div>
        </div>
      </div>
    </div>
    <!-- <div class="comfirm">
      <el-button class="comfirm-btn" type="primary">确认</el-button>
    </div> -->
    <AddCar ref="addCar" @add-result="addResult2"></AddCar>
  </div>
</template>
<script setup lang="ts">
import AddCar from './components/addCar.vue'
import { Edit, Delete } from '@element-plus/icons-vue'
import { ref, reactive, toRefs, onMounted, onUnmounted } from 'vue'
import { WebSocketService } from '@/utils/websocket'
import { StompWebSocketService } from '@/utils/websocket1'
import { Client } from '@stomp/stompjs'
import { loadInfo } from '@/api/user'
import initData, { initDatas } from './initData'
import { getParamItem, randomUUID } from '@/utils/index'
import { carList } from '@/utils/enum'
import webSocket from '@/utils/stomp/index'
import { useCarsStore } from '@/stores/recommendAlarmList'

// WebSocket服务实例
const wsService: StompWebSocketService | null = null
const clientStomp = ref<any>(null)
const client = ref<any>(null)

const carsStore = useCarsStore()
const sourceDatas = ref()
const isHasUnit = ref(true)
const addCar = ref<InstanceType<typeof AddCar>>()
const performanceInputRef = ref()
const editIconRef = ref()

const addCarHandle = () => {
  if (addCar.value) {
    addCar.value.dialogVisible = true
  }
}
// 打开编辑
const editCarHandle = (car: any) => {
  car.editing = !car.editing
}
// 删除
const deleteHandle = (index: number, item?: any) => {
  if (isHasUnit.value) {
    item.list.splice(index, 1)
  } else {
    sourceDatas.value.splice(index, 1)
  }
}
const keydownHandle = (e: any, car: any) => {
  if (e.keyCode === 13) {
    car.editing = false
    car.percent = (car.performanceValue / car.performance).toFixed(2)
  }
}
// 初始化数据方法
const initDataHandle = () => {
  const urlSsHasUnit = getParamItem('isHasUnit')
  // initData.B1.isHasUnit = urlSsHasUnit === 'true'
  const data = JSON.parse(JSON.stringify(initData))
  const alarmInfo = localStorage.getItem('alarmInfo')
  if (alarmInfo) {
    let alarmInfoed = JSON.parse(alarmInfo).vehicles
    alarmInfoed = alarmInfoed.map((item: any) => {
      const carItem = carList.find((car) => {
        return item.type === car.name
      })
      return {
        ...item,
        unitName: carItem?.type,
      }
    })
    isHasUnit.value = urlSsHasUnit === 'true'
    // 区分有无单元处理
    if (isHasUnit.value) {
      data.B1.items.forEach((item: any) => {
        const subItemObj = alarmInfoed.filter((subItem: any) => {
          return item.type === subItem.unitName
        })
        if (subItemObj) {
          subItemObj.forEach((ele: any) => {
            const itemListObj = item.list.find((listItem: any) => {
              return listItem.name === ele.type
            })
            if (itemListObj) {
              itemListObj.performance = ele.performance.value
                ? Number(ele.performance.value)
                : Number(itemListObj.performance) + Number(ele.performance.value)
            } else {
              item.list.push({
                name: ele.type,
                // carId: '001',
                percent: '0.0',
                performance: ele.performance.value,
                performanceUnit: ele.performance.unit,
                performanceLabel: '核心性能',
                performanceValue: 0,
                performanceStatus: false, // 性能达标
              })
            }
          })
        }
      })
      sourceDatas.value = data.B1.items
      console.log(sourceDatas.value)
    } else {
      const arr: any[] = []
      alarmInfoed.forEach((item: any) => {
        arr.push({
          name: item.type,
          // carId: '001',
          percent: '0.0',
          performance: item.performance.value,
          performanceUnit: item.performance.unit,
          performanceLabel: '核心性能',
          performanceValue: 0,
          performanceStatus: false, // 性能达标
        })
      })
      sourceDatas.value = data.B1.items[0].list.concat(arr)
    }
  }
}

/**
 * @description: 初始化WebSocket
 */
const initStomp = (url: string) => {
  const heartbeatOutgoing = 20000
  // 连接配置
  const connectConfig = {
    brokerURL: url,
    connectHeaders: {
      // login: import.meta.env.VITE_APP_CLIENT_ACCOUNT,
      // passcode: import.meta.env.VITE_APP_CLIENT_ACCOUNT_PASSCODE,
    },
    reconnectDelay: 5000,
    heartbeatIncoming: 1000,
    heartbeatOutgoing: heartbeatOutgoing,
  }
  clientStomp.value = new Client(connectConfig)
  // clientStomp.value.brokerURL = url

  clientStomp.value.onConnect = function (frame: any) {
    console.log('Connected: ' + frame)
    clientStomp.value.subscribe('MsgReceiptTopic', (greeting: any) => {
      console.log('收到消息', greeting.body) // 收到消息
      // if (greeting.body.cmd === 'slztRefresh') {
      // }
    })
  }

  console.log(clientStomp.value)
  clientStomp.value.activate()
}

// 新增回调
const addResult = (result: any) => {
  console.log(result)
  // 判断是否有单元
  if (isHasUnit.value) {
    const items = sourceDatas.value.find((item) => {
      return item.type === result.unitName
    })
    // 判断是否存在新增所对应的单元
    if (items) {
      const carItem = items.list.find((item) => {
        return item.name === result.name
      })
      // 判断是否存在该类型消防车
      if (carItem) {
        if (result.logicMode === 1) {
          items.list.push({
            name: result.name,
            // carId: '001',
            percent: '0',
            performance: result.performance,
            performanceUnit: result.performanceUnit,
            performanceLabel: '核心性能',
            performanceValue: result.performanceValue,
            performanceStatus: false, // 性能达标
          })
        } else {
          carItem.performance = Number(carItem.performance) + Number(result.performance)
          carItem.percent = (carItem.performanceValue / carItem.performance).toFixed(2)
        }
      } else {
        items.list.push({
          name: result.name,
          // carId: '001',
          percent: '0',
          performance: result.performance,
          performanceUnit: result.performanceUnit,
          performanceLabel: '核心性能',
          performanceValue: result.performanceValue,
          performanceStatus: false, // 性能达标
        })
      }
    } else {
      sourceDatas.value.push({
        type: result.unitName,
        list: [
          {
            name: result.name,
            // carId: '001',
            percent: '0',
            performance: result.performance,
            performanceUnit: result.performanceUnit,
            performanceLabel: '核心性能',
            performanceValue: result.performanceValue,
            performanceStatus: false, // 性能达标
          },
        ],
      })
    }
  } else {
    const carItem = sourceDatas.value.find((item) => {
      return item.name === result.name
    })
    // 判断是否存在该类型消防车
    if (carItem) {
      if (result.logicMode === 1) {
        sourceDatas.value.push({
          name: result.name,
          // carId: '001',
          percent: '0',
          performance: result.performance,
          performanceUnit: result.performanceUnit,
          performanceLabel: '核心性能',
          performanceValue: result.performanceValue,
          performanceStatus: false, // 性能达标
        })
      } else {
        carItem.performance = Number(carItem.performance) + Number(result.performance)
        carItem.percent = (carItem.performanceValue / carItem.performance).toFixed(2)
      }
    } else {
      sourceDatas.value.push({
        name: result.name,
        // carId: '001',
        percent: '0',
        performance: result.performance,
        performanceUnit: result.performanceUnit,
        performanceLabel: '核心性能',
        performanceValue: result.performanceValue,
        performanceStatus: false, // 性能达标
      })
    }
  }
}
// 新增回调
const addResult2 = (result: any) => {
  console.log(result)
  // 判断是否有单元
  if (isHasUnit.value) {
    const items = sourceDatas.value.find((item: any) => {
      return item.groupType === result.groupType
    })
    // 判断是否存在新增所对应的单元
    if (items) {
      const carItem = items.list.find((item: any) => {
        return item.type === result.type
      })
      // 判断是否存在该类型消防车
      if (carItem) {
        if (carItem.performance.calcType === 'max') {
          items.list.push(result)
        } else {
          carItem.performance.value =
            Number(carItem.performance.value) + Number(result.performance.value)
        }
      } else {
        items.list.push(result)
      }
    } else {
      sourceDatas.value.push({
        groupType: result.groupType,
        list: [result],
      })
    }
  } else {
    const carItem = sourceDatas.value.find((item: any) => {
      return item.type === result.type
    })
    // 判断是否存在该类型消防车
    if (carItem) {
      if (carItem.performance.calcType === 'max') {
        sourceDatas.value.push(result)
      } else {
        carItem.performance.value =
          Number(carItem.performance.value) + Number(result.performance.value)
      }
    } else {
      sourceDatas.value.push(result)
    }
  }
}
// 初始化数据
const loadInfoHandle = () => {
  loadInfo()
    .then((res) => {
      const result: any = res.data.data
      if (res.data.code === 200) {
        carsStore.setOriginPageData(result?.data)
      }
    })
    .finally(() => {
      initCarsObj()
    })
}

// 初始化页面车辆数据
const initCarsObj = () => {
  const alarmInfo = localStorage.getItem('alarmInfo')
  if (alarmInfo) {
    const result = JSON.parse(alarmInfo)
    console.log(result)
    let alarmInfoed = result.data.vehicles
    alarmInfoed = alarmInfoed.map((item: any) => {
      const carItem = carList.find((car) => {
        return item.type === car.name
      })
      return {
        ...item,
        groupType: carItem?.type,
      }
    })
    carsStore.pageData.B1.items = alarmInfoed
    // carsStore.setOriginPageData(initDatas.data)
    console.log(carsStore.pageData)
    if (isHasUnit.value) {
      // sourceDatas.value = carsStore.pageData.B1.items.map((item) => {})
      const result = groupByCategory(carsStore.pageData.B1.items)
      console.log(result)
      sourceDatas.value = result
    } else {
      sourceDatas.value = carsStore.pageData.B1.items
    }
  }
  console.log(sourceDatas.value)
}
const formatInitData = () => {
  const alarmInfo = localStorage.getItem('alarmInfo')
  if (alarmInfo) {
    const result = JSON.parse(alarmInfo)
    console.log(result)
  }
}

// 数据格式化
const groupByCategory = (arr: any) => {
  // 1. 用对象暂存分组结果（key=分类，value=对应列表）
  const groupObj: Record<any, any> = {}
  arr.forEach((item: any) => {
    // 若分类不存在，初始化空数组；存在则直接push
    if (!groupObj[item.groupType]) {
      groupObj[item.groupType] = []
    }
    groupObj[item.groupType].push(item)
  })
  // 2. 转换为数组格式（[{category: 'A', list: [...]}, ...]）
  return Object.keys(groupObj).map((groupType) => ({
    groupType,
    list: groupObj[groupType],
  }))
}

// 监听websorkey数据变化
const watchAndUpdateData = () => {
  window.addEventListener('feature-message', (event: Event) => {
    interface FeatureMessageDetail {
      [key: string]: any
    }
    const customEvent = event as CustomEvent<FeatureMessageDetail>
    if (customEvent.detail.pageId === 10 && customEvent.detail.businessId === '1000') {
      console.log('监听的event事件', customEvent.detail)
    }
  })
}

// 通过websocket更新数据
const updateWebsocketData = () => {
  const messageData = {
    messageId: randomUUID(),
    messageType: 'FrontChangeStatus',
    timestamp: Date.now(),
    data: {
      pageId: getParamItem('pageId'),
      businessId: getParamItem('businessId'),
      data: [
        {
          ...carsStore.pageData.B1,
        },
        {
          ...carsStore.pageData.B2,
        },
      ],
    },
  }

  client.value.sendMessage(messageData, '/queue/FrontQueue')
}

// document点击事件，关闭编辑状态
const pageClickHandle = (event: Event) => {
  const isTarget =
    (performanceInputRef.value[0] && performanceInputRef.value[0].contains(event.target as Node)) ||
    (editIconRef.value[0] && editIconRef.value[0].contains(event.target as Node))
  if (isTarget) {
    return
  }
  sourceDatas.value.forEach((item: any) => {
    if (item.editing) {
      item.editing = false
    }
  })
}

onMounted(() => {
  isHasUnit.value = getParamItem('isHasUnit') === 'true'
  // initWebSocket()
  // initDataHandle()
  // initStomp('ws://192.168.170.135:61614')
  loadInfoHandle()
  // formatInitData()
  client.value = new webSocket({
    brokerURL: 'ws://192.168.170.135:61614',
  })
  console.log(client.value)
  client.value.connect()

  watchAndUpdateData()
  setTimeout(() => {
    updateWebsocketData()
  }, 5000)
})
</script>
<style lang="scss" scoped>
.ai-alarm-list {
  max-width: 1200px;
  margin: auto;
  padding: 20px;
  min-height: 100vh;
  background: $default-bg;
  color: $default-color;
  .type-slot {
    border: 1px solid #aaa;
    margin: 20px 0;
    padding: 20px;
    border-radius: 5px;
    .type-value {
      color: red;
      font-weight: bold;
      text-align: right;
    }
  }
  .content {
    margin: 20px 0;
    .unit-name {
      display: inline-block;
      padding: 2px 5px;
      font-size: 18px;
      font-weight: bold;
      background: #ccc;
    }
    .car-box {
      border: 1px solid #ccc;
      border-radius: 0 5px 5px 5px;
      padding: 10px;
      .car-item {
        padding: 30px 20px;
        margin: 5px 0;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border: 1px solid #ccc;
        border-radius: 3px;
        position: relative;
        &:hover .edit-icon {
          display: block !important;
        }
        .car-name {
          width: 200px;
          font-size: 16px;
          font-weight: bold;
        }
        .progress-bar {
          margin: 0 20px;
          flex: 1;
        }
        .desc {
          width: 200px;
          margin-left: 20px;
          text-align: left;
          .performance-value {
            color: #03bf16;
          }
          .performance-input {
            width: 50px;
          }
        }
        .edit {
          width: 60px;
          display: flex;
          align-items: center;
          .edit-icon {
            display: none;
            font-size: 16px;
            margin: 0 5px;
            cursor: pointer;
            &:hover {
              color: #03bf16;
            }
          }
        }
        .status {
          position: absolute;
          right: 0;
          top: 0;
          background: #03bf16;
          color: #fff;
          text-align: center;
          padding: 2px 5px;
          font-size: 14px;
        }
      }
    }
  }
  .comfirm {
    text-align: right;
    .comfirm-btn {
      width: 80px;
      color: #fff;
    }
  }
}
</style>
