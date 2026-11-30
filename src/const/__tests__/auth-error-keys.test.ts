// @vitest-environment node
import { AUTH_ERROR_KEYS } from 'const/auth-error-keys'
import { i18next } from 'providers/i18n-config'
import { describe, expect, it } from 'vitest'

describe('AUTH_ERROR_KEYS', () => {
  it.each(Object.entries(AUTH_ERROR_KEYS))(
    'gives %s copy in English and Simplified Chinese',
    (_code, key) => {
      expect(i18next.exists(key, { lng: 'en' })).toBe(true)
      expect(i18next.exists(key, { lng: 'zh-CN' })).toBe(true)
    },
  )
})
