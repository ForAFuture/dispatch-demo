/*
 * @Description: 文件描述
 * @Author: liangyongxiang
 * @Date: 2025-11-25 15:31:13
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-11-26 17:42:52
 */
// 为浏览器环境添加global变量的polyfill，解决STOMP/SockJS需要访问global的问题
// if (typeof global === 'undefined') {
//   // @ts-ignore
//   window.global = window
// }
if (typeof (window as any).global === 'undefined') {
  ;(window as any).global = window
}

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import './assets/scss/main.scss'
import permissionDirective from './directives/permission'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(permissionDirective)
app.use(ElementPlus)

app.mount('#app')
