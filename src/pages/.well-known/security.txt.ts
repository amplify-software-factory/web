import type { APIRoute } from 'astro'
import { projectConfig } from 'config/project-config'

function expiresInOneYear(): string {
  const expiry = new Date()
  expiry.setUTCFullYear(expiry.getUTCFullYear() + 1)

  return expiry.toISOString()
}

export const GET: APIRoute = () => {
  const body = [
    `# ${projectConfig.displayName} — security contact (RFC 9116)`,
    `Contact: mailto:${projectConfig.securityEmail}`,
    `Expires: ${expiresInOneYear()}`,
    'Preferred-Languages: en',
    '',
  ].join('\n')

  return new Response(body, {
    headers: {
      'cache-control': 'public, max-age=3600, s-maxage=86400',
      'content-type': 'text/plain; charset=utf-8',
    },
  })
}
