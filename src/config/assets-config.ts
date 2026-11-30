import outputs from '../../amplify_outputs.json'

function readCdnBaseUrl(): string | null {
  const value = (outputs as { custom?: { assetsCdnUrl?: unknown } }).custom?.assetsCdnUrl

  if (typeof value !== 'string' || !value.startsWith('https://')) {
    return null
  }

  return value.replace(/\/+$/, '')
}

export const assetsConfig = {
  cdnBaseUrl: readCdnBaseUrl(),

  // WARNING: the backend denies CloudFront every other zone, so a CDN URL for one answers `403`. Add a zone
  // only after the backend const has it.
  cdnServedZones: ['profiles'],
} as const
