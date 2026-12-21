import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'

import { applyLocale, i18n } from '../i18n'
import GiscusComments from './GiscusComments.vue'

const mountGiscus = () => mount(GiscusComments, { global: { plugins: [i18n] } })

describe('GiscusComments', () => {
  afterEach(() => {
    document.body.replaceChildren()
    applyLocale('en')
  })

  it('loads Giscus with the repository discussion configuration', () => {
    const wrapper = mountGiscus()
    const script = wrapper.get('script')

    expect(script.attributes('src')).toBe('https://giscus.app/client.js')
    expect(script.attributes('data-repo')).toBe('sheepbox8646/ac.box')
    expect(script.attributes('data-repo-id')).toBe('R_kgDOTW0Yvg')
    expect(script.attributes('data-category')).toBe('Announcements')
    expect(script.attributes('data-category-id')).toBe(
      'DIC_kwDOTW0Yvs4DBUKR',
    )
    expect(script.attributes('data-mapping')).toBe('pathname')
    expect(script.attributes('data-reactions-enabled')).toBe('1')
    expect(script.attributes('data-emit-metadata')).toBe('0')
    expect(script.attributes('data-input-position')).toBe('top')
    expect(script.attributes('data-theme')).toBe('light')
    expect(script.attributes('data-lang')).toBe('en')
    expect(script.attributes('data-loading')).toBe('lazy')

    wrapper.unmount()
    expect(document.querySelectorAll('script[src="https://giscus.app/client.js"]')).toHaveLength(0)
  })

  it('shows the Giscus interface in Chinese for Chinese visitors', () => {
    applyLocale('zh-CN')

    const wrapper = mountGiscus()

    expect(wrapper.get('script').attributes('data-lang')).toBe('zh-CN')
  })

  it('does not leave duplicate scripts across remounts', () => {
    const first = mountGiscus()
    first.unmount()
    const second = mountGiscus()

    expect(second.findAll('script[src="https://giscus.app/client.js"]')).toHaveLength(1)
  })
})
