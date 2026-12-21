import { flushPromises, mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import type { Project } from '../data/projects'
import { applyLocale, i18n } from '../i18n'
import { clearGitHubRepositoryCache } from '../services/github'
import ProjectCard from './ProjectCard.vue'

const githubProject: Project = {
  name: 'example',
  description: { en: 'An example repository.', 'zh-CN': '示例仓库。' },
  githubRepo: 'owner/example',
}

function githubResponse(stargazersCount: number, archived = false) {
  return {
    ok: true,
    status: 200,
    json: async () => ({
      stargazers_count: stargazersCount,
      archived,
    }),
  } as Response
}

function mountCard(options: { props: { project: Project } }) {
  return mount(ProjectCard, { ...options, global: { plugins: [i18n] } })
}

describe('ProjectCard', () => {
  beforeEach(() => {
    clearGitHubRepositoryCache()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    applyLocale('en')
  })

  it('shows loading and then live GitHub stars and archived state', async () => {
    let resolveResponse: (response: Response) => void = () => undefined
    const response = new Promise<Response>((resolve) => {
      resolveResponse = resolve
    })
    vi.stubGlobal('fetch', vi.fn().mockReturnValue(response))

    const wrapper = mountCard({ props: { project: githubProject } })
    await nextTick()
    expect(wrapper.get('.project-github-icon').exists()).toBe(true)
    // The star is a mask icon like GitHub/Website, not a font glyph whose
    // vertical position depends on whichever fallback font provides it.
    expect(wrapper.get('.project-star-icon').text()).toBe('')
    expect(wrapper.get('.project-stars').text()).toContain('Stars')
    expect(wrapper.get('.project-stars').text()).toContain('…')

    resolveResponse(githubResponse(1234, true))
    await flushPromises()

    expect(wrapper.get('.project-stars').text()).toContain('Stars')
    expect(wrapper.get('.project-stars').text()).toContain('1,234')
    expect(wrapper.text()).toContain('Deprecated')
  })

  it('shows an unavailable state instead of reporting zero on failure', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: false, status: 403 } as Response),
    )

    const wrapper = mountCard({ props: { project: githubProject } })
    await flushPromises()

    expect(wrapper.text()).toContain('Stars unavailable')
    expect(wrapper.text()).not.toContain('Stars 0')
  })

  it('reuses successful repository metadata during the session', async () => {
    const fetchMock = vi.fn().mockResolvedValue(githubResponse(8))
    vi.stubGlobal('fetch', fetchMock)

    const first = mountCard({ props: { project: githubProject } })
    await flushPromises()
    first.unmount()

    const second = mountCard({ props: { project: githubProject } })
    await flushPromises()

    expect(second.text()).toContain('Stars 8')
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('aborts an unfinished GitHub request when unmounted', () => {
    let requestSignal: AbortSignal | undefined
    vi.stubGlobal(
      'fetch',
      vi.fn((_url: string, init?: RequestInit) => {
        requestSignal = init?.signal ?? undefined
        return new Promise<Response>(() => undefined)
      }),
    )

    const wrapper = mountCard({ props: { project: githubProject } })
    wrapper.unmount()

    expect(requestSignal?.aborted).toBe(true)
  })

  it('supports linked non-GitHub projects without GitHub metadata', () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    const wrapper = mountCard({
      props: {
        project: {
          name: 'website',
          description: { en: 'A standalone website.', 'zh-CN': '独立网站。' },
          homepageUrl: 'https://example.com',
          deprecated: true,
        },
      },
    })

    expect(wrapper.get('h3 a').attributes('href')).toBe('https://example.com')
    expect(wrapper.find('.project-github').exists()).toBe(false)
    expect(wrapper.find('.project-stars').exists()).toBe(false)
    expect(wrapper.get('.project-website').attributes('href')).toBe(
      'https://example.com',
    )
    expect(wrapper.find('.project-logo-empty').exists()).toBe(true)
    expect(wrapper.text()).toContain('Deprecated')
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('links the title to the website and keeps GitHub plus a Website link in the footer', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(githubResponse(42)))

    const wrapper = mountCard({
      props: {
        project: {
          ...githubProject,
          homepageUrl: 'https://example.com',
        },
      },
    })
    await flushPromises()

    expect(wrapper.get('h3 a').attributes('href')).toBe('https://example.com')
    expect(wrapper.get('.project-github').attributes('href')).toBe(
      'https://github.com/owner/example',
    )

    const website = wrapper.get('.project-website')
    expect(website.text()).toBe('Website')
    expect(website.attributes('href')).toBe('https://example.com')
    expect(website.attributes('target')).toBe('_blank')
    expect(website.find('.project-website-icon').exists()).toBe(true)

    const metaItems = wrapper
      .get('.project-meta')
      .element.querySelectorAll(':scope > *')
    expect(Array.from(metaItems).map((node) => node.className)).toEqual([
      'project-website',
      'project-github',
      'project-stars',
    ])
  })

  it('omits the Website link when the title falls back to GitHub', () => {
    vi.stubGlobal('fetch', vi.fn().mockReturnValue(new Promise(() => undefined)))

    const wrapper = mountCard({ props: { project: githubProject } })

    expect(wrapper.get('h3 a').attributes('href')).toBe(
      'https://github.com/owner/example',
    )
    expect(wrapper.find('.project-website').exists()).toBe(false)
  })

  it('renders a configured project logo in the square logo area', () => {
    vi.stubGlobal('fetch', vi.fn())

    const wrapper = mountCard({
      props: {
        project: {
          name: 'website',
          description: { en: 'A standalone website.', 'zh-CN': '独立网站。' },
          logoUrl: '/project-logo.png',
        },
      },
    })

    expect(wrapper.get('.project-logo img').attributes('src')).toBe(
      '/project-logo.png',
    )
    expect(wrapper.find('.project-logo-empty').exists()).toBe(false)
  })

  it('shows the description in Chinese and keeps the labels in English', () => {
    vi.stubGlobal('fetch', vi.fn().mockReturnValue(new Promise(() => undefined)))
    applyLocale('zh-CN')

    const wrapper = mountCard({
      props: {
        project: {
          ...githubProject,
          homepageUrl: 'https://example.com',
          deprecated: true,
        },
      },
    })

    expect(wrapper.get('.project-card-copy p').text()).toBe('示例仓库。')
    expect(wrapper.get('.project-website').text()).toBe('Website')
    expect(wrapper.get('.project-deprecated').text()).toBe('Deprecated')
    expect(wrapper.text()).not.toContain('An example repository.')
  })
})
