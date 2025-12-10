<!--
 * @Description: 添加车辆
 * @Author: liangyongxiang
 * @Date: 2025-12-03 14:40:43
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-12-05 18:04:19
-->
<template>
  <!-- <div class="add-car"></div> -->
  <el-dialog
    class="add-car"
    v-model="dialogVisible"
    title="新增车辆"
    width="500"
    :before-close="handleClose"
  >
    <div class="dialog-content">
      <el-form ref="addFormRef" :model="addForm" :rules="rules" label-width="120px" inline>
        <el-form-item label="车辆种类" prop="type">
          <el-select
            class="select-box"
            v-model="addForm.type"
            placeholder="请选择车辆种类"
            @change="handleChange"
          >
            <el-option
              :label="item.name"
              :value="item.name"
              v-for="item in carList"
              :key="item.name"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          v-if="addForm.type"
          label="核心性能"
          class="performance-form-item"
          prop="performance"
        >
          <el-input v-model.number="addForm.performance" />
          <span class="performance-unit">{{ addForm.performanceUnit }}</span>
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="addHandle">确认添加</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup lang="ts">
import { ref, watch } from 'vue'
import { carList } from '@/utils/enum'
import { type FormInstance } from 'element-plus'

const dialogVisible = ref(false)
const currentSelectObj = ref()
const resultData = ref()

const addFormRef = ref<FormInstance>()
const addForm = ref({
  performance: '',
  type: '',
  performanceUnit: '',
})

const rules = {
  type: [
    {
      required: true,
      message: '请选择车辆种类',
      trigger: 'change',
    },
  ],
  performance: [
    {
      required: true,
      message: '请输入核心性能',
      trigger: 'blur',
    },
    {
      type: 'number',
      message: '核心性能必须为数字值',
    },
  ],
}

const emit = defineEmits(['addResult'])
const handleClose = (done: () => void) => {
  done()
}
const addHandle = () => {
  addFormRef.value?.validate((valid) => {
    if (valid) {
      // resultData.value = {
      //   name: currentSelectObj.value.name,
      //   // carId: '001',
      //   percent: '0.0',
      //   performance: addForm.value.performance,
      //   performanceUnit: currentSelectObj.value.performanceUnit,
      //   performanceLabel: '核心性能',
      //   performanceValue: 0,
      //   performanceStatus: false, // 性能达标
      //   logicMode: currentSelectObj.value.logicMode,
      //   unitName: currentSelectObj.value.unitName,
      // }
      resultData.value = {
        type: currentSelectObj.value.name,
        groupType: currentSelectObj.value.type,
        performance: {
          value: addForm.value.performance,
          unit: currentSelectObj.value.performanceUnit,
          calcType: currentSelectObj.value.logicMode,
        },
      }
      emit('addResult', resultData.value)
      dialogVisible.value = false
    }
  })
  console.log('addForm', addForm.value)
}

const handleChange = (val: any) => {
  console.log('val', val)
  const item = carList.find((item) => item.name === val)
  currentSelectObj.value = item
  if (item) {
    addForm.value.performanceUnit = item.performanceUnit || ''
  }
}

watch(dialogVisible, (val) => {
  console.log('val', val)
  if (!val) {
    // addForm.value.performance = ''
    // addForm.value.type = ''
    // addForm.value.performanceUnit = ''
    addFormRef.value?.resetFields()
  }
})

defineExpose({
  dialogVisible,
})
</script>
<style lang="scss" scoped>
.add-car {
  .dialog-content {
    .select-box {
      width: 192px;
    }
    .performance-form-item {
      position: relative;
      .performance-unit {
        position: absolute;
        left: calc(100% + 10px);
      }
    }
  }
}
</style>
