<!--
 * @Description: 已选资源统计列表
 * @Author: liangyongxiang
 * @Date: 2025-12-03 14:34:18
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-12-09 17:56:29
-->
<template>
  <div class="selected-resource">
    <!-- 车辆资源统计 -->
    <div class="statistics">
      <div>已选车辆资源</div>
      <div>{{ selectStore.selectData.length }}项</div>
    </div>
    <!-- 具体资源表格 -->
    <div class="resource-table">
      <div class="table-header">
        <div class="unit-type">单元类型</div>
        <div class="car-name">车辆名称</div>
        <div class="car-number">车牌</div>
        <div class="performance">核心性能</div>
        <div class="remark">备注信息</div>
      </div>
      <div class="table-body">
        <div class="" v-for="item in tableData" :key="item.stationName">
          <div class="table-row station-header">
            <div class="left">
              <span>
                <el-tooltip
                  class="box-item"
                  effect="dark"
                  :content="item.phone"
                  placement="top-start"
                >
                  <el-icon :size="20" class="edit-icon"><PhoneFilled /></el-icon>
                </el-tooltip>
              </span>

              <span>{{ item.name }}</span>
            </div>
            <div class="right">
              <span>{{ item.distance }}</span>
              <span class="manager" v-if="item.isManager">主管</span>
            </div>
          </div>
          <div class="table-row" v-for="subItem in item.carList" :key="subItem.carNumber">
            <div class="unit-type">{{ subItem.unitType }}</div>
            <div class="car-name">{{ subItem.type }}</div>
            <div class="car-number">{{ subItem.cphm }}</div>
            <div class="performance">{{ subItem.performance }}{{ subItem.performanceUnit }}</div>
            <div class="remark">
              <el-tooltip
                class="box-item"
                effect="dark"
                :content="subItem.desc"
                placement="top-start"
              >
                <span>{{ subItem.desc }}</span>
              </el-tooltip>
            </div>
            <div class="delete-btn">
              <el-icon :size="20" class="edit-icon" @click="deleteHandle(subItem)"
                ><Delete
              /></el-icon>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- 底部操作 -->
    <div class="resource-footer">
      <div class="main-operate">
        <el-input class="remark-input" type="textarea" placeholder="请输入备注..."></el-input>
        <el-button class="dispatch-btn" type="primary">调派</el-button>
      </div>
      <div class="tips-operate">
        <div class="left">
          <span>调派统计：</span>
          <span>队站{{ tableData?.length }}个，车辆{{ selectStore.selectData.length }}辆</span>
        </div>
        <span class="right" @click="emptyResource">清空勾选资源</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Delete, PhoneFilled } from '@element-plus/icons-vue'
import { ref, watch } from 'vue'
import { useSelectStore } from '@/stores/selectResource'

const selectStore = useSelectStore()

const tableData = ref<Record<string, any>>([])

const deleteHandle = (item: any) => {
  selectStore.delSelectData(item)
}

const emptyResource = () => {
  selectStore.clearSelectData()
}

const sortData = (arr: Record<string, any>[]) => {
  return arr.sort((a, b) => {
    return a.distance - b.distance
  })
}

// 数据格式化
const groupByCategory = (arr: any) => {
  // 1. 用对象暂存分组结果（key=分类，value=对应列表）
  const groupObj: Record<any, any> = {}
  arr.forEach((item: any) => {
    // 若分类不存在，初始化空数组；存在则直接push
    if (!groupObj[item.name]) {
      groupObj[item.name] = []
    }
    groupObj[item.name].push(item)
  })
  // 2. 转换为数组格式（[{category: 'A', list: [...]}, ...]）
  return Object.keys(groupObj).map((name) => ({
    name,
    phone: groupObj[name][0].phone,
    distance: groupObj[name][0].distance,
    isManager: groupObj[name][0].isManager,
    id: groupObj[name][0].id,
    carList: groupObj[name],
  }))
}

watch(
  () => selectStore.selectData,
  (newVal) => {
    tableData.value = sortData(groupByCategory(newVal))
  },
  { immediate: true, deep: true },
)
</script>

<style lang="scss" scoped>
.selected-resource {
  border: 1px solid #ccc;
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
  .statistics {
    display: flex;
    height: 50px;
    align-items: center;
    justify-content: space-between;
    padding: 10px;
    border-bottom: 1px solid #ccc;
  }
  .resource-table {
    flex: 1;
    overflow: auto;
    .unit-type {
      width: 100px;
    }
    .car-name {
      width: 100px;
    }
    .car-number {
      width: 100px;
    }
    .performance {
      width: 100px;
    }
    .remark {
      flex: 1;
      white-space: nowrap; /*规定段落中的文本不进行换行*/
      overflow: hidden; /*内容会被修剪，并且其余内容是不可见的。*/
      text-overflow: ellipsis; /*显示省略号来代表被修剪的文本*/
    }
    .delete-btn {
      width: 40px;
      text-align: right;
      cursor: pointer;
      &:hover {
        color: #409eff;
      }
    }
    .table-header {
      height: 36px;
      padding: 0 10px;
      display: flex;
      align-items: center;
      background: #d7d7d7;
    }
    .table-body {
      border-bottom: 1px solid #ccc;
      .table-row {
        height: 36px;
        display: flex;
        align-items: center;
        padding: 0 10px;
        border-top: 1px solid #ccc;
      }
      .station-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        .left {
          display: flex;
          align-items: center;
          .box-item {
            width: 100px;
            height: 40px;
          }
        }
        .right {
          .manager {
            margin-left: 10px;
            background: #03bf16;
            color: #fff;
            border-radius: 3px;
            padding: 0 3px;
          }
        }
      }
    }
  }
  .resource-footer {
    // height: 200px;
    padding: 0 10px;
    .main-operate {
      display: flex;
      .remark-input {
        height: 80px;
        flex: 1;
        margin-right: 15px;
        :deep(.el-textarea__inner) {
          height: 100%;
        }
      }
      .dispatch-btn {
        width: 160px;
        height: 80px;
        font-size: 30px;
      }
    }
    .tips-operate {
      width: calc(100% - 175px);
      margin: 10px 0;
      display: flex;
      justify-content: space-between;
      .right {
        user-select: none;
        cursor: pointer;
        color: #409eff;
      }
    }
  }
}
</style>
