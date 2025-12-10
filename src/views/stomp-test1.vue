<!--
 * @Description: 文件描述
 * @Author: liangyongxiang
 * @Date: 2025-11-26 09:49:17
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-12-03 16:22:02
-->
<template>
  <div>
    <div class="connection-status" :class="{ connected: wsConnected }">
      {{ wsConnected ? '已连接' : '未连接' }}
    </div>
    <button @click="sendMessage" :disabled="!wsConnected">发送消息</button>
    <div v-for="msg in messages" :key="msg.id">
      {{ msg.content }}
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { StompWebSocketService } from '@/utils/websocket1'

const messages = ref<any[]>([])
const wsConnected = ref(false)
const wsService = ref()

onMounted(() => {
  // 使用示例
  wsService.value = new StompWebSocketService('ws://192.168.170.135:61614', 'your-token')

  // 连接
  wsService.value.connect()

  // 订阅消息
  wsService.value.subscribe(
    '/topic/messages',
    (message: any) => {
      console.log('Received message:', message)
    },
    'message-subscription',
  )

  // 发布消息
  wsService.value.publish('/topic/messages', {
    type: 'notification',
    content: 'Hello from WebSocket client',
  })
})

onUnmounted(() => {
  if (wsService.value) {
    wsService.value.unsubscribe('message-subscription')
    wsService.value.disconnect()
  }
})

const sendMessage = () => {
  if (wsService.value && wsService.value.connected) {
    wsService.value.publish('/app/send', {
      content: 'Hello WebSocket!',
      timestamp: new Date().toISOString(),
    })
  }
}
</script>

<style>
.connection-status {
  padding: 8px;
  margin-bottom: 16px;
  border-radius: 4px;
  background-color: #ff4444;
  color: white;
}

.connection-status.connected {
  background-color: #44ff44;
}
</style>
