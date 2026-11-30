// Runs as a blocking script in <head>, before first paint. Kept as a static file so the CSP's 'self' source
// allows it without a hash. Mirrors src/const/locale.ts (LOCALES), the key in src/const/storage-keys.ts, and
// readStoredLocale in src/services/locale-preference.ts: the stored value is JSON, and a missing or unknown
// value means en, the default locale.
;(() => {
  var storageKey = 'sampleco.locale'
  var locales = ['en', 'zh-CN']
  function readStoredLocale() {
    var raw = null
    var stored = 'en'
    try {
      raw = window.localStorage.getItem(storageKey)
      if (raw !== null) {
        stored = JSON.parse(raw)
      }
    } catch (_error) {
      stored = 'en'
    }
    return locales.indexOf(stored) === -1 ? 'en' : stored
  }
  document.documentElement.lang = readStoredLocale()
  // ClientRouter copies <html> attributes from the incoming document, which resets lang to en.
  document.addEventListener('astro:before-swap', (event) => {
    event.newDocument.documentElement.lang = readStoredLocale()
  })
})()
