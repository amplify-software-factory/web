// WARNING: only a root-relative path is accepted, or the redirect that follows is an open redirect; `//evil.example`
// is protocol-relative, so a second leading slash is refused too.
export function parseNextPath(search: string): string | null {
  const next = new URLSearchParams(search).get('next')
  if (!next?.startsWith('/') || next.startsWith('//')) {
    return null
  }
  return next
}
