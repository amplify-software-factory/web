import type { APIRoute } from 'astro'
import { getSiteOrigin } from 'utils/url/getSiteOrigin'

export const GET: APIRoute = ({ site }) => {
  const origin = getSiteOrigin(site)
  const body = ['User-agent: *', 'Allow: /', '', `Sitemap: ${origin}/sitemap-index.xml`, ''].join(
    '\n',
  )
  return new Response(body, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  })
}
