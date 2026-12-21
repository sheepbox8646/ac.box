import {
  createRouter,
  createWebHistory,
  type RouterHistory,
  type RouteRecordRaw,
} from 'vue-router'

import { i18n } from './i18n'

import GuestbookView from './views/GuestbookView.vue'
import MeView from './views/MeView.vue'
import ProjectsView from './views/ProjectsView.vue'

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'me',
    component: MeView,
    meta: { titleKey: 'titles.me' },
  },
  {
    path: '/projects',
    name: 'projects',
    component: ProjectsView,
    meta: { titleKey: 'titles.projects' },
  },
  {
    path: '/guestbook',
    name: 'guestbook',
    component: GuestbookView,
    meta: { titleKey: 'titles.guestbook' },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

export function createAppRouter(
  history: RouterHistory = createWebHistory(import.meta.env.BASE_URL),
) {
  const router = createRouter({ history, routes })

  router.afterEach((to) => {
    const titleKey = to.meta.titleKey as string | undefined
    document.title = titleKey ? i18n.global.t(titleKey) : 'Acbox'
  })

  return router
}
