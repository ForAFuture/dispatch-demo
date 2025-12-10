/*
 * @Description: 文件描述
 * @Author: liangyongxiang
 * @Date: 2025-11-25 17:20:16
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-12-02 15:16:10
 */
/**
 * stomp通过https/http协议链接
 */
import { Client, type StompSubscription } from '@stomp/stompjs'
import SockJS from 'sockjs-client'

export interface WebSocketConfig {
  url: string
  headers?: Record<string, string>
  reconnectDelay?: number
  heartbeatIncoming?: number
  heartbeatOutgoing?: number
}

export class WebSocketService {
  private client: Client
  private subscriptions: Map<string, StompSubscription> = new Map()
  private reconnectAttempts = 0 // 重连次数
  private maxReconnectAttempts = 5 // 最大重连次数
  private connectionStatus: 'disconnected' | 'connecting' | 'connected' | 'error' = 'disconnected' // 连接状态

  constructor(config: WebSocketConfig) {
    this.client = new Client({
      webSocketFactory: () => new SockJS(config.url),
      connectHeaders: config.headers || {},
      reconnectDelay: config.reconnectDelay || 5000,
      heartbeatIncoming: config.heartbeatIncoming || 4000,
      heartbeatOutgoing: config.heartbeatOutgoing || 4000,
      // 连接成功回调
      onConnect: (frame) => {
        console.log('Connected to WebSocket server')
        this.connectionStatus = 'connected'
        this.reconnectAttempts = 0
        // this.resubscribeAll()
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

  // 连接WebSocket
  connect(onConnect: () => void, onError: (error: any) => void) {
    if (this.client) {
      this.client.onConnect = (frame) => {
        console.log('Connected: ' + frame)
        onConnect()
      }

      this.client.onStompError = (frame) => {
        console.error('Broker reported error: ' + frame.headers['message'])
        console.error('Additional details: ' + frame.body)
        onError(frame)
      }

      this.client.activate()
    }
  }

  // 断开连接
  disconnect() {
    if (this.client && this.client.connected) {
      this.client.deactivate()
      this.subscriptions.clear()
    }
  }

  // 订阅消息
  subscribe(destination: string, callback: (message: any) => void, id?: string) {
    const subscriptionId = id || destination
    if (this.subscriptions.has(subscriptionId)) {
      this.unsubscribe(subscriptionId)
    }
    if (this.client && this.client.connected) {
      const subscription = this.client.subscribe(
        destination,
        (message) => {
          callback(JSON.parse(message.body))
        },
        { id: subscriptionId },
      )

      if (id) {
        this.subscriptions.set(id, subscription)
      }
      return subscription
    }
    return null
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
  publish(destination: string, body: any, headers?: Record<string, string>) {
    if (this.client && this.client.connected) {
      this.client.publish({
        destination,
        body: JSON.stringify(body),
        headers,
      })
    }
  }
}
