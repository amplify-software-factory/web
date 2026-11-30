import { assetsConfig } from 'config/assets-config'

function isServedByCdn(path: string): boolean {
  const zone = path.split('/')[0]

  return assetsConfig.cdnServedZones.some((servedZone) => servedZone === zone)
}

export function getAssetUrl(path?: string | null): string | null {
  if (!path) {
    return null
  }
  if (path.startsWith('http')) {
    return path
  }
  if (!assetsConfig.cdnBaseUrl || !isServedByCdn(path)) {
    return null
  }

  const encodedPath = path.split('/').map(encodeURIComponent).join('/')

  return `${assetsConfig.cdnBaseUrl}/${encodedPath}`
}
