<!--
 * @Description: 调派页面 
 * @Author: liangyongxiang
 * @Date: 2025-12-02 15:58:01
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-12-09 17:57:53
-->
<template>
  <div class="dispatch">
    <!-- 左侧 -->
    <div class="content-left">
      <!-- 快速搜索 -->
      <div class="quick-search">
        <el-input
          class="quick-search-input"
          v-model="quickSearch"
          clearable
          :prefix-icon="Search"
          placeholder="输入车牌号、车辆类型快速搜索"
        >
          <!-- <template #prefix>
            <el-icon class="el-input__icon"><search /></el-icon>
          </template> -->
        </el-input>
        <el-button @click="quickSearchHandle" type="primary">快速搜索</el-button>
      </div>
      <!-- 查询结果表格 -->
      <div class="table-content">
        <!-- 过滤条件：单元标签 -->
        <UnitTag></UnitTag>
        <!-- 过滤条件：距离、状态、车辆类型 -->
        <div class="filter-bar">
          <div class="left-filter">
            <el-checkbox class="filter-checkbox" v-model="setTop" size="large"
              >主管队站置顶</el-checkbox
            >
            <el-checkbox class="filter-checkbox" v-model="setDistance" size="large"
              >按距离</el-checkbox
            >
          </div>
          <div class="right-filter">
            <div class="filter-item car-status">
              <label>车辆状态 </label>
              <el-select v-model="carStatus" placeholder="选择车辆状态" style="width: 140px">
                <el-option
                  v-for="item in carStatusOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </div>
            <div class="filter-item car-type">
              <label>车辆筛选 </label>
              <el-select v-model="carType" placeholder="选择车辆类型" style="width: 140px">
                <el-option
                  v-for="item in carTypeOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </div>
          </div>
        </div>
        <!-- 结果表格 -->
        <div class="table">
          <div class="fire-station" v-for="item in tableData" :key="item.id">
            <div class="row fire-station-header" @click="switchRowStatus(item)">
              <div class="header-left">
                <el-tooltip
                  class="box-item"
                  effect="dark"
                  :content="item.phone"
                  placement="top-start"
                >
                  <el-icon><PhoneFilled /></el-icon>
                </el-tooltip>

                <span class="name">{{ item.name }}</span>
              </div>
              <div class="header-right">
                <span class="distance">{{ item.distance }}</span>
                <span class="manager" v-if="item.isManager">主管</span>
              </div>
            </div>
            <template v-if="!item.isShowCar">
              <div
                class="row car-item"
                :class="{ 'car-item-selected': subItem.checked }"
                v-for="subItem in item.carList"
                :key="subItem.carId"
                @click="selectItemChange($event, item, subItem)"
              >
                <el-checkbox
                  class="car-checkbox"
                  v-model="subItem.checked"
                  size="large"
                  @change="selectChange($event, item, subItem)"
                ></el-checkbox>
                <div class="car-status">{{ subItem.status }}</div>
                <div class="car-performance">{{ subItem.performance }}</div>
                <div class="car-cphm">{{ subItem.cphm }}</div>
                <div class="car-desc">
                  <el-tooltip
                    class="box-item"
                    effect="dark"
                    :content="subItem.desc"
                    placement="top-start"
                  >
                    <span>{{ subItem.desc }}</span>
                  </el-tooltip>
                </div>
              </div>
            </template>
          </div>
        </div>
      </div>
    </div>
    <!-- 右侧 -->
    <div class="content-right">
      <div class="top-header">
        <div class="left">
          <span>警情编号：</span>
          <span>1111213123232323233223233132132</span>
        </div>
        <div class="right">
          <span>接警时间：</span>
          <span>{{ formatDate(new Date()) }}</span>
        </div>
      </div>
      <SelectedResource></SelectedResource>
    </div>
  </div>
</template>
<script setup lang="ts">
import UnitTag from './components/unitTag.vue'
import SelectedResource from './components/selectedResource.vue'
import { Search, Delete, PhoneFilled } from '@element-plus/icons-vue'
import { onMounted, ref, watch } from 'vue'
import { type CheckboxValueType } from 'element-plus'
import { useSelectStore } from '@/stores/selectResource'
import { formatDate } from '@/utils/index'

const selectStore = useSelectStore()
const unitList = ref([])
const quickSearch = ref('') // 快速搜索绑定值
const setTop = ref(true) // 是否置顶
const setDistance = ref(false) // 是否按距离
const carStatus = ref('') // 车辆状态
const carType = ref('') // 车辆类型
const tableData = ref([
  {
    id: 1,
    phone: '123456789',
    name: '消防站1',
    distance: '1km',
    isManager: true,
    carList: [
      {
        carId: 1,
        unitType: '作战供水',
        name: '车辆1',
        status: '待命',
        type: '水罐消防车',
        cphm: '苏A12345',
        performance: '50L/S',
        desc: '这是一辆水罐消防车，主要用于扑救火灾，具有强大的灭火能力。',
      },
      {
        carId: 2,
        unitType: '作战供水',
        name: '车辆2',
        status: '出动',
        type: '泡沫消防车',
        cphm: '苏A12345',
        performance: '50L/S',
        desc: '这是一辆泡沫消防车，主要用于扑救火灾，具有强大的灭火能力。',
      },
      {
        carId: 3,
        unitType: '作战供水',
        name: '车辆1',
        status: '待命',
        type: '水罐消防车',
        cphm: '苏A12345',
        performance: '50L/S',
        desc: '这是一辆水罐消防车，主要用于扑救火灾，具有强大的灭火能力。',
      },
      {
        carId: 4,
        unitType: '作战供水',
        name: '车辆2',
        status: '出动',
        type: '泡沫消防车',
        cphm: '苏A12345',
        performance: '50L/S',
        desc: '这是一辆泡沫消防车，主要用于扑救火灾，具有强大的灭火能力。',
      },
      {
        carId: 5,
        unitType: '作战供水',
        name: '车辆1',
        status: '待命',
        type: '水罐消防车',
        cphm: '苏A12345',
        performance: '50L/S',
        desc: '这是一辆水罐消防车，主要用于扑救火灾，具有强大的灭火能力。',
      },
      {
        carId: 6,
        unitType: '作战供水',
        name: '车辆2',
        status: '出动',
        type: '泡沫消防车',
        cphm: '苏A12345',
        performance: '50L/S',
        desc: '这是一辆泡沫消防车，主要用于扑救火灾，具有强大的灭火能力。',
      },
    ],
  },
  {
    id: 2,
    phone: '123456789',
    name: '消防站2',
    distance: '2km',
    carList: [
      {
        carId: 7,
        unitType: '作战供水',
        name: '车辆3',
        status: '待命',
        type: '泡沫消防车',
        cphm: '苏A12345',
        performance: '50L/S',
        desc: '载水5吨 高倍泡沬1吨 带抢险器材 有车载炮 载浮艇泵',
      },
      {
        carId: 8,
        unitType: '作战供水',
        name: '车辆1',
        status: '待命',
        type: '水罐消防车',
        cphm: '苏A12345',
        performance: '50L/S',
        desc: '这是一辆水罐消防车，主要用于扑救火灾，具有强大的灭火能力。',
      },
      {
        carId: 9,
        unitType: '作战供水',
        name: '车辆2',
        status: '出动',
        type: '泡沫消防车',
        cphm: '苏A12345',
        performance: '50L/S',
        desc: '这是一辆泡沫消防车，主要用于扑救火灾，具有强大的灭火能力。',
      },
    ],
  },
])
// 车辆状态
const carStatusOptions = [
  {
    value: '0',
    label: '待命',
  },
  {
    value: '1',
    label: '出动',
  },
]
// 车辆类型
const carTypeOptions = [
  {
    value: '0',
    label: '水罐消防车',
  },
  {
    value: '1',
    label: '泡沫消防车',
  },
]

// 快速搜索点击事件
const quickSearchHandle = () => {
  console.log(quickSearch.value)
}
const selectChange = (val: CheckboxValueType, item: any, subItem: any) => {
  if (subItem.checked) {
    selectStore.delSelectData(subItem)
  } else {
    selectStore.addSelectData({
      ...subItem,
      id: item.id,
      name: item.name,
      phone: item.phone,
      distance: item.distance,
      isManager: item.isManager,
    })
  }
  subItem.checked = !subItem.checked
}
const selectItemChange = (val: PointerEvent, item: any, subItem: any) => {
  // 防止选择文字触发
  if (window.getSelection()?.toString()) {
    return
  }
  if (subItem.checked) {
    selectStore.delSelectData(subItem)
  } else {
    selectStore.addSelectData({
      ...subItem,
      id: item.id,
      name: item.name,
      phone: item.phone,
      distance: item.distance,
      isManager: item.isManager,
    })
  }
  subItem.checked = !subItem.checked
}
const tableDataInit = () => {
  tableData.value.forEach((item: any) => {
    item.isShowCar = false
    item.carList.forEach((subItem: any) => {
      const eleObj = selectStore.selectData.find((ele: any) => {
        return ele.carId === subItem.carId
      })
      if (eleObj) {
        subItem.checked = true
      } else {
        subItem.checked = false
      }
    })
  })
}
const switchRowStatus = (item: any) => {
  // 防止选择文字触发
  if (window.getSelection()?.toString()) {
    return
  }
  item.isShowCar = !item.isShowCar
}

watch(
  () => selectStore.selectData,
  () => {
    tableDataInit()
  },
  { immediate: true, deep: true },
)
onMounted(() => {
  tableDataInit()
})
</script>
<style lang="scss" scoped>
.dispatch {
  padding: 20px;
  display: flex;
  width: 100%;
  height: 100%;
  .content-left {
    width: 60%;
    margin-right: 20px;
    // background-color: #f0f0f0;
    display: flex;
    flex-direction: column;
    .quick-search {
      text-align: right;
      height: 40px;
      .quick-search-input {
        width: 400px;
        margin-right: 5px;
      }
    }
    .table-content {
      // margin-top: 10px;
      flex: 1;
      border: 1px solid #ccc;
      display: flex;
      flex-direction: column;
      overflow: auto;
      .filter-bar {
        padding: 5px 10px;
        border-top: 1px solid #ccc;
        border-bottom: 1px solid #ccc;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .left-filter {
          .filter-checkbox {
            :deep(.el-checkbox__inner) {
              width: 18px;
              height: 18px;
            }
            :deep(.el-checkbox__label) {
              font-size: 16px;
            }
          }
        }
        .right-filter {
          display: flex;
          .filter-item {
            // margin: 0 10px;
          }
        }
      }
      .table {
        flex: 1;
        overflow-y: auto;
        .fire-station {
          .fire-station-header {
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0 10px;
            // &:first-child {
            //   border: unset;
            // }
            .name {
              margin-left: 10px;
            }
            .distance {
              margin-right: 10px;
            }
            .manager {
              background: #03bf16;
              color: #fff;
              border-radius: 3px;
              padding: 0 3px;
            }
          }
          .row {
            border-bottom: 1px solid #ccc;
            &:nth-last-child(1) {
              // border-bottom: unset;
            }
          }
          .car-item {
            padding: 0 10px;
            display: flex;
            align-items: center;
            &.car-item-selected {
              background: #81d3f8;
            }
            .car-checkbox {
              :deep(.el-checkbox__inner) {
                width: 20px;
                height: 20px;
              }
            }
            .car-status {
              width: 80px;
              margin-left: 10px;
            }
            .car-performance {
              width: 100px;
            }
            .car-cphm {
              width: 100px;
            }
            .car-desc {
              flex: 1;
              white-space: nowrap; /*规定段落中的文本不进行换行*/
              overflow: hidden; /*内容会被修剪，并且其余内容是不可见的。*/
              text-overflow: ellipsis; /*显示省略号来代表被修剪的文本*/
            }
          }
        }
      }
    }
  }
  .content-right {
    width: calc(40% - 20px);
    display: flex;
    flex-direction: column;
    .top-header {
      height: 40px;
      display: flex;
      justify-content: space-between;
      // align-items: center;
      line-height: 32px;
      font-size: 18px;
    }
  }
}
</style>
