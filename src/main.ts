import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query';

import './style.css';
import { createApp } from 'vue';

import App from './App.vue';
import { router } from './router';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity, // 🚀 永不过期（桌面应用推荐）
      gcTime: 1000 * 60 * 30, // 🗑️ 30分钟清缓存
      refetchOnWindowFocus: false, // ❌ 切窗口不自动请求
      retry: 1, // 🔁 失败重试1次
    },
    mutations: {
      retry: 0, // mutation一般不自动重试
    },
  },
});

createApp(App).use(router).use(VueQueryPlugin, { queryClient }).mount('#app');
