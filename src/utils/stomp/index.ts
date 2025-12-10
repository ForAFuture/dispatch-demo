/*
 * @Author: yangzuocheng
 * @Date: 2025-03-24 11:27:08
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-12-05 17:23:27
 * @Description: 坐席实时消息监听
 */
import { Client } from '@stomp/stompjs'

export interface MonitorConfig {
  brokerURL: string
  connectHeaders?: Record<string, any>
  reconnectDelay?: number
  heartbeatIncoming?: number
  heartbeatOutgoing?: number
  // debug?: boolean;
}

type topicType = 'SpeechResultTopic' | 'ReceieveFeature'

export default class Monitor {
  private client: Client // stomp客户端
  private isConnected = false // 是否连接
  private subscription: any = null // 订阅对象

  constructor(private config: MonitorConfig) {
    this.client = new Client({
      brokerURL: config.brokerURL, // ws://192.168.169.179:8001/ws
      reconnectDelay: config.reconnectDelay || 3000, // 自动重连间隔时间
      heartbeatIncoming: config.heartbeatIncoming || 4000, // 入站心跳 (期望从服务器（RabbitMQ）接收心跳信号的间隔时间（毫秒)
      heartbeatOutgoing: config.heartbeatOutgoing || 4000, // 出站心跳
      // debug: config.debug ? (str) => console.log('[STOMP]', str) : undefined,
    })

    this.eventHandlers()
  }

  // stomp连接事件处理
  private eventHandlers() {
    this.client.onConnect = (_frame) => {
      console.log('坐席监听已连接')
      this.isConnected = true
      this.subscribe()
    }

    this.client.onStompError = (frame) => {
      console.error('坐席监听连接错误:', frame.headers.message)
      this.isConnected = false
    }
  }

  // 订阅消息
  private subscribe() {
    // this.subscription = this.client.subscribe(
    //   `/topic/SpeechResultTopic`, // 订阅的队列或主题
    //   (message: any) => {
    //     const contentObj = JSON.parse(message.body || '{}')

    //     console.log('坐席监听消息subscribe:', contentObj)

    //     // 使用事件总线发布消息，供其他组件订阅
    //     this.publishMessage(contentObj, 'SpeechResultTopic')
    //   },
    // )

    this.subscription = this.client.subscribe(
      `/topic/ReceieveFeature`, // 订阅的队列或主题
      (message: any) => {
        const contentObj = JSON.parse(message.body || '{}')

        console.log('要素监听subscribe:', contentObj)

        // 使用事件总线发布消息，供其他组件订阅
        this.publishMessage(contentObj, 'ReceieveFeature')
      },
    )

    // this.subscription = this.client.subscribe(
    //   `/topic/NerFeature`, // 订阅的队列或主题
    //   (message: any) => {
    //     const contentObj = JSON.parse(message.body || '{}')

    //     console.log('灾害基本类型监听subscribe:', contentObj)

    //     // 使用事件总线发布消息，供其他组件订阅
    //     this.publishMessage(contentObj)
    //   },
    // )
  }

  // 添加发布消息的方法
  private publishMessage(message: any, topic: topicType) {
    if (topic === 'SpeechResultTopic') {
      // 创建自定义事件
      const event = new CustomEvent('asr-message', {
        detail: message,
        bubbles: true,
        cancelable: true,
      })
      window.dispatchEvent(event)
    }

    // 处理要素识别消息
    if (topic === 'ReceieveFeature') {
      // 创建要素识别事件
      const featureEvent = new CustomEvent('feature-message', {
        detail: message,
        bubbles: true,
        cancelable: true,
      })
      window.dispatchEvent(featureEvent)
    }
  }

  // 使用者主动连接
  public connect() {
    if (!this.client.active) {
      this.client.activate()
    }
  }

  // 使用者主动断开连接
  public disconnect() {
    if (this.subscription) this.subscription?.unsubscribe?.()
    this.client.deactivate()
  }

  // 发送消息到指定主题 /topic/SpeechResultTopic
  public sendMessage(message: any, destination: string = '/queue/FrontQueue') {
    if (!this.client.active || !this.isConnected) {
      console.error('无法发送消息：客户端未连接')
      return false
    }

    try {
      // 发送消息
      this.client.publish({
        destination: destination,
        body: JSON.stringify(message),
        headers: { 'content-type': 'application/json' },
      })

      console.log('消息发送成功:', message)
      return true
    } catch (error) {
      console.error('消息发送失败:', error)
      return false
    }
  }

  // 获取连接状态
  public getConnectionStatus(): boolean {
    return this.isConnected
  }
}
