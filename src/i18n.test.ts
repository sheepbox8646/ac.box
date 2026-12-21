import { afterEach, describe, expect, it } from 'vitest'

import { applyLocale, detectLocale, i18n } from './i18n'

describe('detectLocale', () => {
  it.each([
    [['zh-CN'], 'zh-CN'],
    [['zh'], 'zh-CN'],
    [['zh-TW', 'en-US'], 'zh-CN'],
    [['zh-Hant-HK'], 'zh-CN'],
    [['en-US', 'zh-CN'], 'en'],
    [['en'], 'en'],
  ] as const)('maps %j to %s', (languages, expected) => {
    expect(detectLocale(languages)).toBe(expected)
  })

  it('skips unsupported languages until it finds Chinese or English', () => {
    expect(detectLocale(['ja-JP', 'zh-CN', 'en'])).toBe('zh-CN')
    expect(detectLocale(['fr-FR', 'en-GB'])).toBe('en')
  })

  it('falls back to English when nothing matches', () => {
    expect(detectLocale(['ja-JP', 'de-DE'])).toBe('en')
    expect(detectLocale([])).toBe('en')
  })

  it('does not treat languages that merely start with "zh" or "en" as a match', () => {
    expect(detectLocale(['enx'])).toBe('en')
    expect(detectLocale(['zha', 'zh-CN'])).toBe('zh-CN')
  })
})

describe('applyLocale', () => {
  afterEach(() => applyLocale('en'))

  it('switches the active locale and the document language together', () => {
    applyLocale('zh-CN')

    expect(i18n.global.locale.value).toBe('zh-CN')
    expect(document.documentElement.lang).toBe('zh-CN')
  })
})
