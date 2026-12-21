import { createI18n } from 'vue-i18n'

export const locales = ['en', 'zh-CN'] as const
export type Locale = (typeof locales)[number]
export type Localized = Record<Locale, string>

const en = {
  nav: {
    label: 'Main navigation',
    me: 'Me',
    projects: 'Projects',
    guestbook: 'Guestbook',
  },
  me: {
    avatarAlt: "Acbox's avatar",
    socialLinks: 'Social links',
  },
  projects: {
    title: 'Projects',
    description: 'Things I am building or have worked on.',
    categories: {
      currentFocused: 'Current Focused',
      ai: 'AI',
      toys: 'Toys',
      others: 'Others',
    },
    website: 'Website',
    stars: 'Stars',
    starsUnavailable: 'unavailable',
    deprecated: 'Deprecated',
  },
  guestbook: {
    title: 'Guestbook',
    description: 'Sign in with GitHub to leave a message here.',
  },
  titles: {
    me: 'Acbox',
    projects: 'Projects · Acbox',
    guestbook: 'Guestbook · Acbox',
  },
}

type MessageSchema = typeof en

const zhCN: MessageSchema = {
  nav: {
    label: '主导航',
    me: 'Me',
    projects: '项目',
    guestbook: '留言板',
  },
  me: {
    avatarAlt: 'Acbox 的头像',
    socialLinks: '社交链接',
  },
  projects: {
    title: '项目',
    description: '我正在做和做过的东西。',
    categories: {
      currentFocused: 'Current Focused',
      ai: 'AI',
      toys: '玩具',
      others: '其他',
    },
    website: 'Website',
    stars: 'Stars',
    starsUnavailable: '暂不可用',
    deprecated: 'Deprecated',
  },
  guestbook: {
    title: '留言板',
    description: '登录 GitHub 后，可以在这里留下想说的话。',
  },
  titles: {
    me: 'Acbox',
    projects: '项目 · Acbox',
    guestbook: '留言板 · Acbox',
  },
}

/**
 * Picks the site language from the browser's preferred languages: the first
 * Chinese or English entry wins. Every Chinese variant maps to Simplified
 * Chinese, since that is the only Chinese copy; anything else gets English.
 */
export function detectLocale(
  languages: readonly string[] = typeof navigator === 'undefined'
    ? []
    : navigator.languages,
): Locale {
  for (const language of languages) {
    const tag = language.toLowerCase()
    if (tag === 'zh' || tag.startsWith('zh-')) return 'zh-CN'
    if (tag === 'en' || tag.startsWith('en-')) return 'en'
  }
  return 'en'
}

export const i18n = createI18n<[MessageSchema], Locale, false>({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages: { en, 'zh-CN': zhCN },
})

export function applyLocale(locale: Locale) {
  i18n.global.locale.value = locale
  if (typeof document !== 'undefined') {
    document.documentElement.lang = locale
  }
}
