/*
 * @Description: 文件描述
 * @Author: liangyongxiang
 * @Date: 2025-11-25 15:31:13
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-12-04 11:19:15
 */
import {
  createRouter,
  createWebHistory,
  createWebHashHistory,
  type RouteRecordRaw,
} from 'vue-router'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/home',
  },
  { path: '/:pathMatch(.*)', redirect: '/not-found' },
  {
    path: '/not-found',
    component: () => import('../views/not-found/index.vue'),
  },
  {
    path: '/home',
    name: 'Home',
    component: () => import('../views/home.vue'),
  },
  {
    path: '/stomp',
    name: 'stomp',
    meta: {
      title: 'stomp',
      // requiresAuth: true,
    },
    component: () => import('../views/stomp-test.vue'),
  },
  {
    path: '/stomp1',
    name: 'stomp1',
    component: () => import('../views/stomp-test1.vue'),
  },
  {
    path: '/recommendAlarmList',
    name: 'RecommendAlarmList',
    meta: {
      title: '处警页面',
    },
    component: () => import('../views/recommendAlarmList/index.vue'),
  },
  {
    path: '/dispatchPage',
    name: 'DispatchPage',
    meta: {
      title: '调派页面',
    },
    component: () => import('../views/dispatch/index.vue'),
  },
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
})

// 全局路由前置守卫
router.beforeEach((to, from, next) => {
  // 获取token
  const token = localStorage.getItem('token')

  // 设置页面标题
  document.title = to.meta.title ? `${to.meta.title}` : '资源调派'

  // 判断是否需要登录权限
  if (to.meta.requiresAuth) {
    if (!token) {
      // 未登录，跳转到登录页
      next({
        path: '/login',
        query: { redirect: to.fullPath }, // 保存要跳转的地址
      })
    } else {
      next()
    }
  } else {
    // 不需要登录权限的页面直接访问
    // 如果已登录且访问登录页，则重定向到首页
    if (token && to.path === '/login') {
      next({ path: '/home' })
    } else {
      next()
    }
  }
})

export default router
