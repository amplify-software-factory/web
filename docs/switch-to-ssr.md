# Switching this site to server rendering

This repo builds a static site (`output: 'static'`) with client islands. Switch a route to server
rendering when it needs per-request data, an auth check before the HTML is sent, or a secret at render
time. Speed alone is not a reason: the app is private and its data loads behind skeletons, so static
HTML with islands is the design here.

## 1. Pick the mode

Astro prerenders every page at build time. Two options need an adapter (step 2):

- **Hybrid:** keep `output: 'static'` and add `export const prerender = false` to each page that renders
  per request.
- **Server:** set `output: 'server'` and add `export const prerender = true` to public pages that can stay
  static.

Source: [Astro, on-demand rendering](https://docs.astro.build/en/guides/on-demand-rendering/).

## 2. Adapter and host

An adapter outputs a script for one runtime. Astro maintains adapters for Node.js, Netlify, Vercel and
Cloudflare.

Astro's AWS guide uses `astro-aws-amplify`, a community adapter, with `output: 'server'`. Its build
config sets `baseDirectory: .amplify-hosting` and moves `node_modules` into
`.amplify-hosting/compute/default`. Check the adapter's maintenance before adopting it.

`build.format: 'file'` in `astro.config.mjs` suits the static host only (web §3). Revisit it.

Source: [Astro, deploy to AWS](https://docs.astro.build/en/guides/deploy/aws/).

## 3. Auth on the server

Tokens move from localStorage to cookies (Amplify JS cookie storage). Middleware reads the session and
redirects before the HTML leaves the server. `useRequireAuth`, `useRedirectIfSignedIn` and `AuthGuard`
check auth in the browser today; their checks move to middleware or page frontmatter.

Mutating forms need CSRF and same-site checks (web §6).

For server-side session reads, use the Amplify JS server-side API (`aws-amplify/adapter-core`). Confirm
its entry points in the Amplify docs before writing code against it.

## 4. Data

- Read per-request data in `.astro` frontmatter (web §5).
- Islands receive data as props.
- A `client:only` island can become `client:load` once its HTML renders on the server. Then the
  hydration rule in frontend §4.3 applies: no storage reads during render.
- Mutations go through Astro Actions. `defineAction` validates `input` with Zod, and `ActionError` carries
  failures back to the client.

Source: [Astro, Actions](https://docs.astro.build/en/guides/actions/).

## 5. Config and secrets

- Declare server secrets in `env.schema` with `envField` (`context: "server"`, `access: "secret"`). Read
  them from `astro:env/server`.
- `validateSecrets` is on in `astro.config.mjs`. Secrets are validated on import.
- Never pass a secret into an island prop.
- `astro.config.mjs` cannot read `import.meta.env`. Use `process.env` there.

Source: [Astro, environment variables](https://docs.astro.build/en/guides/environment-variables/).

## 6. Headers and caching

- `customHttp.yml` covers static files only.
- Set `Cache-Control` on server responses in code, through `Astro.response.headers`.
- Check how `security.csp` treats on-demand pages before relying on it.

## 7. Verify

1. `pnpm build`.
2. Start the server and request every route. Check each status code, 404 and 500 included (web §3).
3. `pnpm smoke --target local`.
4. `pnpm test:e2e`.

## 8. Files that change in this repo

- `astro.config.mjs`: output, adapter, env schema, CSP.
- `amplify.yml`: artifact directory and compute step.
- `customHttp.yml`.
- `src/providers/amplify-config.ts`.
- `src/hooks/useRequireAuth.ts` and `src/hooks/useRedirectIfSignedIn.ts`.
- `src/components/app-shell/AuthGuard.tsx`.
- The `client:only` islands in `src/layouts/` (for example `AppLayout.astro`).
- Coding-standard rules that assume static output (web §2.3).
