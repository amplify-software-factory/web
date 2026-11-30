const domain = 'example.com'
const githubOrg = 'sampleco'

// The values a fork changes to run this site as another product: identity, not copy text.
export const projectConfig = {
  contactEmail: `contact@${domain}`,
  displayName: 'Sampleco',
  domain,
  githubOrg,
  repositoryUrl: `https://github.com/${githubOrg}/web`,
  securityEmail: `security@${domain}`,
  siteOrigins: { main: `https://main.${domain}`, prod: `https://${domain}` },
  storagePrefix: 'sampleco',
} as const
