import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import Markdown from 'unplugin-vue-markdown/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue({ include: [/\.vue$/, /\.md$/] }),
    // Homepage intro copy lives in src/content/*.md, compiled to Vue at build time.
    Markdown({ wrapperClasses: 'intro-text' }),
  ],
})
