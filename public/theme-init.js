// Runs as a blocking script in <head>, before first paint. Kept as a static file so the CSP's 'self' source
// allows it without a hash. Mirrors src/const/theme.ts (key, class) and readStoredTheme: the stored value is JSON,
// and a missing or invalid value means dark, the default theme.
;(() => {
  var storageKey = 'sampleco.theme'
  try {
    const raw = window.localStorage.getItem(storageKey)
    const theme = raw === null ? 'dark' : JSON.parse(raw)
    document.documentElement.classList.toggle('dark', theme !== 'light')
  } catch (_error) {
    document.documentElement.classList.add('dark')
  }
})()
