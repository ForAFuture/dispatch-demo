/**
 * stomp通过ws协议链接
 */
import { Client } from '@stomp/stompjs'
export class StompWebSocketService {
  private client: Client
  private subscriptions: Map<string, any> = new Map()
  private reconnectAttempts = 0 // 重连次数
  private maxReconnectAttempts = 5 // 最大重连次数
  private connectionStatus: 'disconnected' | 'connecting' | 'connected' | 'error' = 'disconnected' // 连接状态

  constructor(wsUrl: string, token?: string) {
    this.client = new Client({
      webSocketFactory: () => new WebSocket(wsUrl),
      connectHeaders: {
        Authorization: token ? `Bearer ${token}` : '',
      },
      heartbeatIncoming: 4000, // 接收心跳间隔
      heartbeatOutgoing: 4000, // 发送心跳间隔
      debug: (str) => console.log('STOMP Debug:', str),
      reconnectDelay: 5000, // 重连间隔
      connectionTimeout: 10000, // 连接超时

      // 连接成功回调
      onConnect: (frame) => {
        console.log('Connected to WebSocket server')
        this.connectionStatus = 'connected'
        this.reconnectAttempts = 0
        this.resubscribeAll()
      },

      // 断开连接回调
      onDisconnect: () => {
        console.log('Disconnected from WebSocket server')
        this.connectionStatus = 'disconnected'
      },

      // 连接错误回调
      onStompError: (frame) => {
        console.error('STOMP Error:', frame.headers['message'])
        this.connectionStatus = 'error'
      },

      // WebSocket错误回调
      onWebSocketError: (error) => {
        console.error('WebSocket Error:', error)
        this.connectionStatus = 'error'
        this.handleReconnect()
      },

      // WebSocket关闭回调
      onWebSocketClose: (event) => {
        console.log('WebSocket closed:', event)
        this.handleReconnect()
      },
    })
  }
  // 获取连接状态
  public getStatus(): string {
    return this.connectionStatus
  }

  // 是否已连接
  public isConnected(): boolean {
    return this.connectionStatus === 'connected' && this.client.connected
  }
  // 处理重连
  private handleReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++
      console.log(
        `Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`,
      )
      setTimeout(() => {
        this.client.activate()
      }, 5000)
    } else {
      console.error('Max reconnection attempts reached')
    }
  }

  // 连接到服务器
  connect() {
    this.client.activate()
  }

  // 断开连接
  disconnect() {
    this.subscriptions.clear()
    this.client.deactivate()
  }

  // 订阅主题
  subscribe(destination: string, callback: (message: any) => void, id?: string) {
    const subscriptionId = id || destination

    if (this.subscriptions.has(subscriptionId)) {
      this.unsubscribe(subscriptionId)
    }

    const subscription = this.client.subscribe(
      destination,
      (message) => {
        callback(JSON.parse(message.body))
      },
      { id: subscriptionId },
    )

    this.subscriptions.set(subscriptionId, subscription)
    return subscriptionId
  }

  // 取消订阅
  unsubscribe(id: string) {
    const subscription = this.subscriptions.get(id)
    if (subscription) {
      subscription.unsubscribe()
      this.subscriptions.delete(id)
    }
  }

  // 发布消息
  publish(destination: string, message: any, headers: any = {}) {
    this.client.publish({
      destination,
      body: JSON.stringify(message),
      headers: {
        'content-type': 'application/json',
        ...headers,
      },
    })
  }

  // 重新订阅所有主题
  private resubscribeAll() {
    // 这里需要保存订阅信息以便重连后重新订阅
    console.log('Resubscribing to all topics...')
  }
}
