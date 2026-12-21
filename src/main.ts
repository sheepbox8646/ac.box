import '@fontsource/maple-mono/400.css'
import '@fontsource/maple-mono/600.css'
import { createApp } from 'vue'

import './style.css'
import App from './App.vue'
import { applyLocale, detectLocale, i18n } from './i18n'
import { createAppRouter } from './router'

const locale = detectLocale()
applyLocale(locale)

if (locale === 'zh-CN') {
  void import('./chinese-fonts')
}

createApp(App).use(i18n).use(createAppRouter()).mount('#app')
