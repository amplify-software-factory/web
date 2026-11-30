// @vitest-environment node
import { i18next } from 'providers/i18n-config'
import { expect, it } from 'vitest'

type Bundle = Record<string, unknown>

function flatten(bundle: Bundle, prefix = ''): Map<string, string> {
  const entries = new Map<string, string>()
  for (const [key, value] of Object.entries(bundle)) {
    const path = prefix ? `${prefix}.${key}` : key
    if (typeof value === 'string') {
      entries.set(path, value)
    } else {
      for (const [child, text] of flatten(value as Bundle, path)) {
        entries.set(child, text)
      }
    }
  }
  return entries
}

function tokens(text: string): string[] {
  return [...text.matchAll(/\{\{\s*(\w+)\s*\}\}/g)].map((match) => match[1] ?? '').sort()
}

const en = flatten(i18next.getResourceBundle('en', 'translation') as Bundle)
const zh = flatten(i18next.getResourceBundle('zh-CN', 'translation') as Bundle)

it('zh-CN has exactly the same keys as en', () => {
  expect([...zh.keys()].sort()).toEqual([...en.keys()].sort())
})

it('zh-CN keeps the interpolation tokens of each en string', () => {
  for (const [key, text] of en) {
    expect(tokens(zh.get(key) ?? ''), key).toEqual(tokens(text))
  }
})
