// Usage: pnpm smoke [--target main|prod|local]   (default main; local = a server on :4321)
// Read-only HTTP checks that the site keeps its promises: pages answer, headers hold.
// Edge-only headers (customHttp.yml on Amplify: HTML and robots.txt cache-control, CSP, X-Frame-Options)
// are checked on main and prod only; a local server does not send them.
import { projectConfig } from '../../src/config/project-config.ts'

const TARGETS = {
  local: 'http://localhost:4321',
  ...projectConfig.siteOrigins,
}

const PAGES = [
  '/',
  '/forgot-password',
  '/privacy',
  '/reset-password',
  '/settings/password',
  '/signin',
  '/signup',
  '/terms',
  '/ui-demo',
  '/verify',
]

const SURFACES = [
  { contentType: 'text/plain', path: '/robots.txt' },
  { contentType: 'text/plain', path: '/.well-known/security.txt' },
  { contentType: 'text/html', path: '/no-such-page-here', status: 404 },
]

const HTML_CACHE_CONTROL = 'public, max-age=0, s-maxage=60, stale-while-revalidate=300'
const MACHINE_CACHE_CONTROL = 'public, max-age=3600, s-maxage=86400'

const failures = []

function readTarget(args) {
  const index = args.indexOf('--target')
  const name = index === -1 ? 'main' : args[index + 1]
  if (!TARGETS[name]) {
    console.error(`❌ Unknown target '${name}'. Use one of: ${Object.keys(TARGETS).join(', ')}`)
    process.exit(1)
  }
  return name
}

function report(ok, description, detail = '') {
  if (!ok) {
    failures.push(detail ? `${description}: ${detail}` : description)
  }
  console.log(`  ${ok ? '✅' : '❌'} ${description}${detail ? ` (${detail})` : ''}`)
}

async function get(path, headers) {
  try {
    return await fetch(`${baseUrl}${path}`, { headers, redirect: 'manual' })
  } catch (error) {
    return { error: error.message, headers: new Headers(), status: 0, text: async () => '' }
  }
}

function describeResponse(response) {
  return response.error ?? `${response.status} ${response.headers.get('content-type') ?? ''}`
}

async function checkPages() {
  console.log('\nPages')
  for (const path of PAGES) {
    const response = await get(path)
    const html = response.status === 200 ? await response.text() : ''
    const ok =
      response.status === 200 &&
      html.includes('<title>') &&
      html.includes('rel="canonical"') &&
      (target === 'local' || response.headers.get('cache-control') === HTML_CACHE_CONTROL)
    report(ok, path, ok ? '' : describeResponse(response))
  }

  if (target === 'local') {
    return
  }
  // Set by the hosting edge (customHttp.yml), so absent from a local server.
  const home = await get('/')
  const policy = home.headers.get('content-security-policy') ?? ''
  report(
    policy.includes('script-src') && !policy.includes("'unsafe-inline'"),
    'Content-Security-Policy without unsafe-inline',
  )
  report(home.headers.get('x-frame-options') === 'DENY', 'X-Frame-Options: DENY')
}

// The pages public/auth-gate.js must guard, and auth pages it must leave open. A sample, not every page.
const SIGNED_IN_PAGES = ['/', '/market-readiness', '/onboarding', '/settings/profile']
const SIGNED_OUT_PAGES = ['/signin', '/signup', '/verify', '/forgot-password', '/reset-password']

async function checkAuthGate() {
  console.log('\nAuth gate')
  for (const path of [...SIGNED_IN_PAGES, ...SIGNED_OUT_PAGES]) {
    const response = await get(path)
    const html = response.status === 200 ? await response.text() : ''
    const guarded = html.includes('data-auth="required"')
    const expected = SIGNED_IN_PAGES.includes(path)
    const ok = html.includes('src="/auth-gate.js"') && guarded === expected
    report(
      ok,
      `${path} ${expected ? 'requires' : 'does not require'} sign-in`,
      ok ? '' : describeResponse(response),
    )
  }
}

async function checkSurfaces() {
  console.log('\nSurfaces')
  for (const { contentType, path, status = 200 } of SURFACES) {
    const response = await get(path)
    const ok =
      response.status === status &&
      (response.headers.get('content-type') ?? '').startsWith(contentType)
    report(ok, `${path} → ${status}`, ok ? '' : describeResponse(response))
  }

  // Edge-only headers from customHttp.yml, so skipped locally.
  const cachedPaths = target === 'local' ? [] : ['/robots.txt']
  for (const path of cachedPaths) {
    const cacheControl = (await get(path)).headers.get('cache-control')
    report(
      cacheControl === MACHINE_CACHE_CONTROL,
      `${path} cache-control`,
      cacheControl ?? 'absent',
    )
  }
}

const target = readTarget(process.argv.slice(2))
const baseUrl = TARGETS[target]

console.log(`🔍 Smoke: ${baseUrl}`)
await checkPages()
await checkAuthGate()
await checkSurfaces()

if (failures.length > 0) {
  console.log(`\n❌ ${failures.length} check(s) failed:`)
  for (const failure of failures) {
    console.log(`   ${failure}`)
  }
  process.exit(1)
}
console.log('\n✅ Every check passed.')
