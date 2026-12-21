import type { Localized } from '../i18n'

export interface Project {
  name: string
  description: Localized
  homepageUrl?: string
  githubRepo?: `${string}/${string}`
  logoUrl?: string
  deprecated?: boolean
}

export type ProjectCategoryId = 'currentFocused' | 'ai' | 'toys' | 'others'

export interface ProjectCategory {
  id: ProjectCategoryId
  projects: Project[]
}

const memoh: Project = {
  name: 'Memoh',
  description: {
    en: 'An open-source multi-agent platform where every agent gets a computer.',
    'zh-CN': '开源的多智能体平台，给每个智能体一台属于自己的电脑。',
  },
  homepageUrl: 'https://memoh.ai',
  githubRepo: 'memohai/Memoh',
  logoUrl: '/project-logos/memoh.svg',
}

const kibotos: Project = {
  name: 'Kibotos',
  description: {
    en: 'Composable cloud computers for AI agents.',
    'zh-CN': '为 AI 智能体打造的可组合云电脑。',
  },
  homepageUrl: 'https://kibo.to',
  logoUrl: '/project-logos/kibotos.svg',
}

export const projectCategories: ProjectCategory[] = [
  {
    id: 'currentFocused',
    projects: [memoh, kibotos],
  },
  {
    id: 'ai',
    projects: [
      {
        name: 'ChatTutor',
        description: {
          en: 'A visual and interactive AI tutor.',
          'zh-CN': '可视化、可交互的 AI 导师。',
        },
        githubRepo: 'HugeCatLab/ChatTutor',
        logoUrl: '/project-logos/chat-tutor.png',
        deprecated: true,
      },
      memoh,
      {
        name: 'Twilight AI',
        description: {
          en: 'A lightweight, idiomatic AI SDK for Go.',
          'zh-CN': '轻量、符合 Go 习惯的 AI SDK。',
        },
        githubRepo: 'memohai/twilight-ai',
        logoUrl: '/project-logos/felinic.png',
      },
      kibotos,
      {
        name: 'Connect IT',
        description: {
          en: 'Self-hosted connector gateway — hold your SaaS credentials once, and hand your agents an endpoint.',
          'zh-CN': '自托管的连接器网关：SaaS 凭证只需配置一次，所有智能体都从同一个端点接入。',
        },
        githubRepo: 'felinics/connect-it',
        logoUrl: '/project-logos/felinic.png',
      },
    ],
  },
  {
    id: 'toys',
    projects: [
      {
        name: 'Oh My GitHub',
        description: {
          en: 'An unofficial GitHub desktop client for repository workflows.',
          'zh-CN': '非官方 GitHub 桌面客户端，日常管理仓库更顺手。',
        },
        homepageUrl: 'https://oh-my-github.app',
        githubRepo: 'ohmygit-hub/ohmygithub',
        logoUrl: '/project-logos/oh-my-github.svg',
      },
      {
        name: 'Cloud PvZ',
        description: {
          en: 'Plants vs. Zombies in the browser, with cloud-synced saves and a save editor.',
          'zh-CN': '在浏览器里玩植物大战僵尸，存档云同步，还带存档编辑器。',
        },
        homepageUrl: 'https://pvz.ac.box',
        githubRepo: 'sheepbox8646/cloud-pvz',
        logoUrl: '/project-logos/cloud-pvz.svg',
      },
    ],
  },
  {
    id: 'others',
    projects: [
      {
        name: 'VueMotion',
        description: {
          en: 'An animation engine for the Vue ecosystem.',
          'zh-CN': '面向 Vue 生态的动画引擎。',
        },
        githubRepo: 'Bug-Duck/vuemotion',
        logoUrl: '/project-logos/vuemotion.svg',
        deprecated: true,
      },
    ],
  },
]
