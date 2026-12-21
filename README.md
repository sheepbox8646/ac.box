# Acbox

Acbox 的个人 Landing Page，使用 Vite 与 Vue 3 构建。

## 本地开发

```bash
pnpm install
pnpm dev
```

## 多语言

页面按浏览器语言自动显示简体中文或英文，文案在 `src/i18n.ts`，项目描述在 `src/data/projects.ts`。

## 主页简介

主页头像下方的简介用 Markdown 书写，按访客语言显示对应的文件：

- 中文：`src/content/intro.zh-CN.md`
- 英文：`src/content/intro.en.md`

文件为空时，页面上不显示这一部分。

## 验证

```bash
pnpm test
pnpm build
```

页面使用 Maple Mono 字体，英文来自 `@fontsource/maple-mono`，中文来自 `@chinese-fonts/maple-mono-cn`；GitHub、X、Telegram 图标来自 Simple Icons，邮箱图标来自 Lucide。
