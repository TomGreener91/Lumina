import { createRouter, createWebHashHistory } from 'vue-router';
import type { UserRole } from '@/types';

declare module 'vue-router' {
  interface RouteMeta {
    requiresAuth?: boolean;
    requiredRole?: UserRole;
    allowDuringPasswordReset?: boolean;
  }
}

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/login', component: () => import('@/views/LoginView.vue') },
    {
      path: '/change-password',
      component: () => import('@/views/ForcePasswordChangeView.vue'),
      meta: { requiresAuth: true, allowDuringPasswordReset: true },
    },
    {
      path: '/',
      component: () => import('@/components/Layout/MainLayout.vue'),
      meta: { requiresAuth: true },
      children: [
        { path: '', component: () => import('@/views/HomeView.vue') },
        { path: 'docs/:docId', component: () => import('@/views/DocView.vue') },
        { path: 'tags/:tag?', component: () => import('@/views/TagSearchView.vue') },
        { path: 'profile', component: () => import('@/views/ProfileView.vue') },
        {
          path: 'admin',
          component: () => import('@/views/AdminView.vue'),
          meta: { requiredRole: 'admin' },
        },
      ],
    },
    {
      path: '/edit/:docId',
      component: () => import('@/views/EditorView.vue'),
      meta: { requiresAuth: true, requiredRole: 'editor' },
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
});

export default router;
