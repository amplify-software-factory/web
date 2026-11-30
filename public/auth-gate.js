// Runs as a blocking script in <head>, before first paint, on every page. Kept as a static file so the CSP's
// 'self' source allows it without a hash. A page that needs a signed-in user says so with
// <html data-auth="required" data-auth-client="<user pool client id>"> (AppLayout, OnboardingLayout); a signed-out visitor is sent to /signin?next=<path>
// before the page shows. Also runs on ClientRouter navigations, which swap the page without reloading.
// Reads the tokens Amplify keeps in localStorage (providers/amplify-config.ts), with no network call. A session
// whose refresh token has expired still passes here; AuthGuard (or the page's useRequireAuth) catches that.
// Only the current client's keys count: tokens left by an earlier user pool or app client do not.
;(() => {
  function isSignedIn(clientId) {
    var clientKey = `CognitoIdentityServiceProvider.${clientId}`
    var username = null
    try {
      username = window.localStorage.getItem(`${clientKey}.LastAuthUser`)
      return Boolean(
        username && window.localStorage.getItem(`${clientKey}.${username}.refreshToken`),
      )
    } catch (_error) {
      return false
    }
  }

  // Returns true when it sent the visitor to sign in.
  function guard(page, url) {
    var root = page.documentElement
    if (root.dataset.auth !== 'required' || isSignedIn(root.dataset.authClient)) {
      return false
    }
    document.documentElement.style.visibility = 'hidden'
    window.location.replace(`/signin?next=${encodeURIComponent(url.pathname + url.search)}`)
    return true
  }

  guard(document, window.location)

  document.addEventListener('astro:before-swap', (event) => {
    if (guard(event.newDocument, event.to)) {
      event.swap = () => undefined
    }
  })

  // Back after signing out can restore a protected page from the back-forward cache without running this script.
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      guard(document, window.location)
    }
  })

  // Another tab signed out or switched account: reload so this tab never acts as the wrong user.
  window.addEventListener('storage', (event) => {
    var root = document.documentElement
    var lastUserKey = `CognitoIdentityServiceProvider.${root.dataset.authClient}.LastAuthUser`
    if (root.dataset.auth === 'required' && (event.key === lastUserKey || event.key === null)) {
      window.location.reload()
    }
  })
})()
