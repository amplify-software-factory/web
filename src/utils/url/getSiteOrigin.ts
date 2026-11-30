export function getSiteOrigin(site: URL | undefined): string {
  if (!site) {
    throw new Error('Astro.site is undefined — set PUBLIC_SITE_URL so `site` resolves.')
  }

  return site.href.replace(/\/$/, '')
}
