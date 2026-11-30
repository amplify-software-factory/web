// @vitest-environment node
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { STORAGE_KEY } from 'const/storage-keys'
import { describe, expect, it } from 'vitest'

// The init scripts run before React loads, so they cannot import STORAGE_KEY and hard-code the key instead.
// This fails when a fork changes storagePrefix and leaves the scripts behind. Vitest runs from the web root.
function readPublicScript(name: string): string {
  return readFileSync(resolve(process.cwd(), 'public', name), 'utf8')
}

describe('public init scripts', () => {
  it('theme-init.js reads the theme key from STORAGE_KEY', () => {
    expect(readPublicScript('theme-init.js')).toContain(`'${STORAGE_KEY.THEME}'`)
  })

  it('locale-init.js reads the locale key from STORAGE_KEY', () => {
    expect(readPublicScript('locale-init.js')).toContain(`'${STORAGE_KEY.LOCALE}'`)
  })
})
