<!--
 * @Description: 文件描述
 * @Author: liangyongxiang
 * @Date: 2025-11-25 15:47:54
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-12-04 17:51:36
-->
<template>
  <!-- <div class="home" v-permission="{ permission: 'admin', role: 'admin' }">home</div> -->
  <div class="home">
    <el-form ref="formRef" :model="form" :rules="rules" label-position="left" label-width="160px">
      <el-form-item label="建筑类型" prop="buildingType">
        <el-select v-model="form.buildingType" placeholder="请选择">
          <el-option :label="item" :value="item" v-for="item in buildingTypeList" :key="item" />
        </el-select>
      </el-form-item>
      <el-form-item label="场所" prop="placeUse">
        <el-select v-model="form.placeUse" placeholder="请选择">
          <el-option :label="item" :value="item" v-for="item in placeUseList" :key="item" />
        </el-select>
      </el-form-item>
      <el-form-item label="时间" prop="currentTime">
        <el-time-select
          v-model="form.currentTime"
          style="width: 240px"
          start="00:00"
          step="00:10"
          end="23:59"
          placeholder="选择时间"
        />
      </el-form-item>
      <el-form-item label="天气" prop="weather">
        <el-select v-model="form.weather" placeholder="请选择">
          <el-option :label="item" :value="item" v-for="item in weatherList" :key="item" />
        </el-select>
      </el-form-item>
      <el-form-item label="是否有重大活动" prop="hasMajorEvent">
        <el-radio-group v-model="form.hasMajorEvent">
          <el-radio :value="true" size="large">是</el-radio>
          <el-radio :value="false" size="large">否</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="能量物质" prop="material">
        <el-select v-model="form.material" placeholder="请选择">
          <el-option :label="item" :value="item" v-for="item in materialList" :key="item" />
        </el-select>
      </el-form-item>
      <el-form-item label="是否有伤亡或被困人员" prop="hasCasualtyOrTrapped">
        <el-radio-group v-model="form.hasCasualtyOrTrapped">
          <el-radio :value="true" size="large">是</el-radio>
          <el-radio :value="false" size="large">否</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="">
        <el-button type="primary" @click="onSubmit">确认</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>
<script setup lang="ts">
console.log(import.meta.env)
import { ref } from 'vue'
import { dispatch } from '@/api/user'
import router from '@/router'
import { type FormInstance } from 'element-plus'

const buildingTypeList = ref(['高层', '低层', '地下', '密闭', '防盗', '其他'])
const placeUseList = ref(['住宅', '学校', '医院', '写字楼', '商场', '工厂', '其他'])
const weatherList = ref(['正常', '大雾', '暴雨', '大风'])
const materialList = ref(['普通物资', '木材/油漆', '易燃易爆', '其他'])

const formRef = ref<FormInstance>()
const form = ref({
  buildingType: '',
  placeUse: '',
  currentTime: '',
  weather: '',
  hasMajorEvent: false,
  material: '',
  hasCasualtyOrTrapped: false,
})

const rules = ref({
  buildingType: [{ required: true, message: '请选择高层建筑', trigger: 'change' }],
  placeUse: [{ required: true, message: '请选择场所', trigger: 'change' }],
  currentTime: [{ required: true, message: '请选择时间', trigger: 'change' }],
  weather: [{ required: true, message: '请选择天气', trigger: 'change' }],
  // hasMajorEvent: [{ required: true, message: '请选择是否有重大活动', trigger: 'change' }],
  material: [{ required: true, message: '请选择物质类型', trigger: 'change' }],
})

const onSubmit = () => {
  formRef.value?.validate((valid) => {
    if (valid) {
      const params = {
        ...form.value,
      }
      dispatch(params).then((res) => {
        localStorage.setItem('alarmInfo', JSON.stringify(res.data))
        router.push({
          name: 'RecommendAlarmList',
          query: {
            isHasUnit: 'true',
          },
        })
      })
    } else {
      console.log('error submit!!')
    }
  })
}
</script>
<style lang="scss" scoped>
.home {
  font-size: $default-size;
  max-width: 800px;
  margin: 20px auto;
}
</style>
