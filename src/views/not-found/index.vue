<!--
 * @Description: 文件描述
 * @Author: liangyongxiang
 * @Date: 2025-11-26 14:56:31
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-11-26 16:38:26
-->
<template>
  <div class="not-found">
    <h3>404</h3>
    <p>页面不存在</p>
    <router-link to="/">返回首页</router-link>
    <el-button @click="$router.back()">返回上一页</el-button>
  </div>
</template>
<script setup lang="ts"></script>
<style lang="scss" scoped>
.not-found {
}
</style>
