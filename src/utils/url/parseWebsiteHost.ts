// The host of a website the user typed, with or without a scheme (`www.acme.com`, `https://acme.com/about`), or
// null when the text is not a usable website. Only http(s) is accepted.
export function parseWebsiteHost(value: string): string | null {
  const trimmed = value.trim()
  if (!trimmed || /\s/.test(trimmed)) {
    return null
  }
  try {
    const { hostname } = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`)
    return hostname.includes('.') ? hostname : null
  } catch {
    return null
  }
}
