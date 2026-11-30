# Security

## Reporting

Report a vulnerability privately through GitHub's advisory form: this repository's **Security** tab, then
**Report a vulnerability**.
Do not open a public issue for anything exploitable. Expect an acknowledgement within a few days.

## Scope

The static build has no server code. The browser holds the Cognito session tokens that Amplify stores in browser storage. It never holds secrets: only `PUBLIC_` values reach the bundle.

## Controls

- Content Security Policy: `security.csp` in [astro.config.mjs](astro.config.mjs).
- Redirects: [astro.config.mjs](astro.config.mjs). Headers and cache: [customHttp.yml](customHttp.yml).
- Environment validation: the `astro:env` schema in [astro.config.mjs](astro.config.mjs).
- Open-redirect guard: `parseNextPath` accepts only root-relative paths, and refuses `//host` and absolute URLs.
- Secret scanning: betterleaks in the Lefthook pre-commit hook and over the full history in CI, configured in [.betterleaks.toml](.betterleaks.toml).
- No raw HTML injection: `set:html` and `dangerouslySetInnerHTML` are not used in `src/`.

## For contributors

- Never commit `.env` or credentials. `.env` is gitignored.
- If you suspect a leak, revoke the credential first, then tell the maintainer.
- Changes to the betterleaks allowlist need the maintainer's approval.
