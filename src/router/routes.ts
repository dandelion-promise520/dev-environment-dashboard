import { createMemoryHistory, createRouter } from 'vue-router';

const routes = [
  { path: '/', component: () => import('@/view/NodeVersion.vue') },
  { path: '/NpmPackage', component: () => import('@/view/NpmPackage.vue') },
];

export const router = createRouter({
  history: createMemoryHistory(),
  routes,
});
