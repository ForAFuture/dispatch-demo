<!--
 * @Description: 进度条组件
 * @Author: liangyongxiang
 * @Date: 2025-12-02 14:03:41
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-12-02 14:03:53
-->
<template>
  <div class="progress">
    <div class="progress-bar" :style="{ width: `${process}%` }"></div>
    <div class="progress-bar-text" :style="{ width: `${process}%` }"></div>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
const props = defineProps({
  // 宽度
  strokeWidth: {
    type: Number,
  },
  process: {
    type: Number,
  },
})
</script>
<style lang="scss" scoped>
.progress {
  width: 100%;
}
</style>
