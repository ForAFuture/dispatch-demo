<!--
 * @Description: 文件描述
 * @Author: liangyongxiang
 * @Date: 2025-11-25 17:35:28
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-11-28 10:42:33
-->
<template>
  <div>
    <button @click="sendMessage">发送消息</button>
    <div v-for="msg in messages" :key="msg.id">
      {{ msg.content }}
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { WebSocketService } from '@/utils/websocket'

// 消息列表
const messages = ref<any[]>([])
// WebSocket服务实例
let wsService: WebSocketService | null = null

onMounted(() => {
  // 初始化WebSocket服务
  wsService = new WebSocketService({
    url: 'http://your-websocket-server-url',
    headers: {
      // 可以添加认证信息等
      Authorization: 'Bearer your-token',
    },
  })

  // 连接WebSocket
  wsService.connect(
    // 连接成功回调
    () => {
      console.log('WebSocket连接成功')

      // 订阅消息
      wsService?.subscribe(
        '/topic/messages',
        (message) => {
          console.log('收到消息:', message)
          messages.value.push(message)
        },
        'message-subscription', // 订阅ID，用于后续取消订阅
      )
    },
    // 连接错误回调
    (error) => {
      console.error('WebSocket连接错误:', error)
    },
  )
})

onUnmounted(() => {
  // 组件卸载时断开连接
  if (wsService) {
    wsService.unsubscribe('message-subscription')
    wsService.disconnect()
  }
})

// 发送消息的方法
const sendMessage = () => {
  if (wsService) {
    wsService.publish('/app/send', {
      content: 'Hello WebSocket!',
      timestamp: new Date().toISOString(),
    })
  }
}
</script>
