import { createMemoryHistory, createRouter } from 'vue-router';

const routes = [
  { path: '/', component: () => import('@/features/node/views/Node.vue') },
  { path: '/Bun', component: () => import('@/features/bun/views/Bun.vue') },
];

export const router = createRouter({
  history: createMemoryHistory(),
  routes,
});
