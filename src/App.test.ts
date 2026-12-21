import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createMemoryHistory } from 'vue-router'

import App from './App.vue'
import { applyLocale, i18n } from './i18n'
import { createAppRouter } from './router'
import { clearGitHubRepositoryCache } from './services/github'

function githubResponse(stargazersCount = 0, archived = false) {
  return {
    ok: true,
    status: 200,
    json: async () => ({
      stargazers_count: stargazersCount,
      archived,
    }),
  } as Response
}

async function mountAt(path: string) {
  const router = createAppRouter(createMemoryHistory())
  await router.push(path)
  await router.isReady()

  const wrapper = mount(App, {
    global: {
      plugins: [i18n, router],
    },
  })

  return { router, wrapper }
}

describe('personal site', () => {
  beforeEach(() => {
    clearGitHubRepositoryCache()
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(githubResponse()))
  })

  afterEach(() => applyLocale('en'))

  it('renders the centered text navigation and personal profile', async () => {
    const { wrapper } = await mountAt('/')
    const links = wrapper.findAll('.site-nav a')

    expect(links.map((link) => link.text())).toEqual([
      'Me',
      'Projects',
      'Guestbook',
    ])
    expect(links.map((link) => link.attributes('href'))).toEqual([
      '/',
      '/projects',
      '/guestbook',
    ])
    expect(wrapper.get('h1').text()).toBe('Acbox')
    expect(wrapper.get('.intro p').text()).toBe('Developer · Founder')
    expect(wrapper.find('.intro-text').exists()).toBe(true)
    expect(document.title).toBe('Acbox')
  })

  it('keeps the requested social destinations', async () => {
    const { wrapper } = await mountAt('/')

    expect(wrapper.get('[aria-label="GitHub"]').attributes('href')).toBe(
      'https://github.com/sheepbox8646',
    )
    expect(wrapper.get('[aria-label="X"]').attributes('href')).toBe(
      'https://x.com/AcboxLiu',
    )
    expect(wrapper.get('[aria-label="Telegram"]').attributes('href')).toBe(
      'https://t.me/acboxawa',
    )
    expect(wrapper.get('[aria-label="Email"]').attributes('href')).toBe(
      'mailto:me@ac.box',
    )
  })

  it('navigates between the projects and guestbook pages', async () => {
    const { router, wrapper } = await mountAt('/')

    await router.push('/projects')
    await flushPromises()
    expect(wrapper.get('h1').text()).toBe('Projects')
    expect(document.title).toBe('Projects · Acbox')

    await router.push('/guestbook')
    await flushPromises()
    expect(wrapper.get('h1').text()).toBe('Guestbook')
    expect(document.title).toBe('Guestbook · Acbox')
  })

  it('redirects unknown routes to the personal profile', async () => {
    const { router, wrapper } = await mountAt('/missing-page')

    expect(router.currentRoute.value.fullPath).toBe('/')
    expect(wrapper.get('h1').text()).toBe('Acbox')
  })

  it('renders the project categories and their projects', async () => {
    const { wrapper } = await mountAt('/projects')
    await flushPromises()

    expect(
      wrapper.findAll('.project-category h2').map((node) => node.text()),
    ).toEqual(['Current Focused', 'AI', 'Toys', 'Others'])
    expect(wrapper.findAll('.project-card h3').map((node) => node.text())).toEqual([
      'Memoh',
      'Kibotos',
      'ChatTutor',
      'Memoh',
      'Twilight AI',
      'Kibotos',
      'Connect IT',
      'Oh My GitHub',
      'Cloud PvZ',
      'VueMotion',
    ])
    expect(wrapper.findAll('.project-deprecated')).toHaveLength(2)
    expect(wrapper.findAll('.project-logo img')).toHaveLength(10)
  })

  it('links each project title to its website, falling back to GitHub', async () => {
    const { wrapper } = await mountAt('/projects')
    await flushPromises()

    expect(
      wrapper.findAll('.project-card h3 a').map((node) => node.attributes('href')),
    ).toEqual([
      'https://memoh.ai',
      'https://kibo.to',
      'https://github.com/HugeCatLab/ChatTutor',
      'https://memoh.ai',
      'https://github.com/memohai/twilight-ai',
      'https://kibo.to',
      'https://github.com/felinics/connect-it',
      'https://oh-my-github.app',
      'https://pvz.ac.box',
      'https://github.com/Bug-Duck/vuemotion',
    ])
    expect(
      wrapper.findAll('.project-github').map((node) => node.attributes('href')),
    ).toEqual([
      'https://github.com/memohai/Memoh',
      'https://github.com/HugeCatLab/ChatTutor',
      'https://github.com/memohai/Memoh',
      'https://github.com/memohai/twilight-ai',
      'https://github.com/felinics/connect-it',
      'https://github.com/ohmygit-hub/ohmygithub',
      'https://github.com/sheepbox8646/cloud-pvz',
      'https://github.com/Bug-Duck/vuemotion',
    ])
    expect(
      wrapper.findAll('.project-website').map((node) => node.attributes('href')),
    ).toEqual([
      'https://memoh.ai',
      'https://kibo.to',
      'https://memoh.ai',
      'https://kibo.to',
      'https://oh-my-github.app',
      'https://pvz.ac.box',
    ])
  })

  it('shows the site in Chinese for Chinese visitors, keeping a few labels in English', async () => {
    applyLocale('zh-CN')
    const { router, wrapper } = await mountAt('/')

    expect(wrapper.findAll('.site-nav a').map((link) => link.text())).toEqual([
      'Me',
      '项目',
      '留言板',
    ])
    // Titles stay in English rather than being forced into Chinese.
    expect(wrapper.get('.intro p').text()).toBe('Developer · Founder')
    expect(wrapper.get('.avatar').attributes('alt')).toBe('Acbox 的头像')
    expect(
      wrapper.findAll('.intro-gallery img').map((node) => node.attributes('src')),
    ).toEqual(['/cats/cat2.png', '/cats/cat1.png'])
    expect(document.documentElement.lang).toBe('zh-CN')

    await router.push('/projects')
    await flushPromises()
    expect(document.title).toBe('项目 · Acbox')
    expect(wrapper.get('h1').text()).toBe('项目')
    expect(
      wrapper.findAll('.project-category h2').map((node) => node.text()),
    ).toEqual(['Current Focused', 'AI', '玩具', '其他'])
    expect(wrapper.text()).toContain('Website')
    expect(wrapper.text()).toContain('Deprecated')
    expect(wrapper.text()).not.toContain('Things I am building')

    await router.push('/guestbook')
    await flushPromises()
    expect(document.title).toBe('留言板 · Acbox')
    expect(wrapper.get('.page-heading p').text()).toBe(
      '登录 GitHub 后，可以在这里留下想说的话。',
    )
  })
})
