# Web

The browser client of Amplify Software Factory, a starter workspace for a product built on AWS Amplify Gen 2. An
Astro static site with React islands, hosted on Amplify Hosting; private screens load in the browser behind
skeletons. It owns no data: it reads and writes through the backend API. It ships what most multi-user products need
first:

- sign-in, sign-up, email verification and password reset;
- the app shell: sidebar, header, mobile tab bar, notifications bell;
- settings: profile and preferences, notifications, sign-in and security, my access, roles, team members, workspace
  setup and the danger zone;
- a one-step onboarding (`PROFILE`) on a generic step flow, and a Home page for your first screen;
- the UI components and design tokens, Biome, knip, Vitest, Playwright, Lefthook and the release scripts.

The sample product is called Sampleco. Its name, domain, origins, GitHub organization and storage prefix live in
`src/config/project-config.ts`. Product context: [PRODUCT.md](PRODUCT.md).

Environments: `main` and `prod`, each deployed from the branch of the same name to the origins in `siteOrigins`.

## Workspace layout

Each layer is its own repo. Clone them into one parent folder; the paths below are where the code expects them.

```
my-project/
  backend/            the Amplify Gen 2 backend (the backend repo)
  .kiro/              coding standards, product specs, agent steering (the kiro repo)
  platform-config/    generated amplify_outputs.json and schema types per environment
  web/                this repo
```

`pnpm config:pull` fetches what it needs from `platform-config`, so a clone of it is optional. Clone `backend` to
generate schema types before your first deploy, or to change the API.

## Prerequisites

- Node: the major in [.nvmrc](.nvmrc); the minimum is in `engines` in [package.json](package.json).
- pnpm: the version in `packageManager`. Enable it with `corepack enable pnpm`.
- betterleaks: `brew install betterleaks`. Lefthook runs it; CI pins its version in [amplify.yml](amplify.yml).
- Playwright browser, only for `pnpm test:e2e`: `pnpm exec playwright install chromium`.

## Quick start

Before the backend has deployed `main` once, platform-config holds no generated types, so generate them from a
backend checkout:

```
cd web
cp .env.example .env                                     # fill in the values listed in .env.example
pnpm install
(cd ../backend && pnpm install && pnpm schema:generate ../web/src/schema-types)
echo '{ "version": "1.4", "auth": { "user_pool_client_id": "placeholder" } }' > amplify_outputs.json
pnpm check
```

For a running app, put the `amplify_outputs.json` of a deployed backend or sandbox in this folder and run `pnpm dev`
(http://localhost:4321). Once the backend has deployed `main`, `pnpm config:pull` replaces both steps: set
`GITHUB_TOKEN` to a token with read access to `<org>/platform-config`. The `EMAIL_*` and `PASSWORD_*` test-account
variables are read only by `pnpm test:e2e`.

## Commands

| Command            | What it does                                               |
| ------------------ | ---------------------------------------------------------- |
| `pnpm dev`         | Dev server on localhost:4321                               |
| `pnpm check`       | Typecheck, lint, tests and knip: the same gate as pre-push |
| `pnpm lint:fix`    | Apply Biome's fixes                                        |
| `pnpm test`        | Unit and component tests (Vitest)                          |
| `pnpm test:e2e`    | Browser journeys (Playwright), run on demand               |
| `pnpm smoke`       | Read-only HTTP checks against `local`, `main` or `prod`    |
| `pnpm config:pull` | Pull backend config and schema types from platform-config  |

The other scripts are in [package.json](package.json).

## Project structure

```
src/
├── api/          backend calls, one file per backend domain
├── assets/       images and raw svg
├── components/   UI shared by two or more features, or by layouts and pages
├── config/       app-wide objects with helpers
├── const/        flat values: routes, storage keys, query keys
├── features/     one folder per product area: components, hooks, utils
├── hooks/        React hooks shared by two or more features
├── i18n/         locale files (en, zh-CN)
├── layouts/      .astro page shells
├── pages/        routes (Astro file routing)
├── providers/    Providers.tsx and the clients it owns
├── services/     browser side effects: storage, navigation, logger
├── styles/       global.css tokens and partials
├── test/         Vitest setup and shared helpers
└── utils/        pure functions, one per file, in subject folders
```

Rules and naming: [CONTRIBUTING.md](CONTRIBUTING.md) and the coding standards in `.kiro/`. UI rules: [DESIGN.md](DESIGN.md).

## Start a new project from this repo

`npx create-amplify-software-factory <folder>` does steps 1 and 2, and the name in `DESIGN.md`, for this repo and
the other template layers (backend, platform-config, .kiro) at once, and commits the result. The steps below are
the same work by hand.

1. Clone it and keep its history, so template updates merge cleanly later:
   `git clone git@github.com:amplify-software-factory/web.git web`, then `git remote rename origin template`.
2. Change `src/config/project-config.ts` (name, domain, site origins, GitHub organization, storage prefix), the one
   matching line in `amplify.yml`, `scripts/config/config-pull.sh` and `public/*-init.js` (a test fails until they
   match), and `name` and `description` in `package.json`. `grep -ri sampleco . --exclude-dir=node_modules` finds
   any old value you missed.
3. Replace the brand: `src/assets/logo/`, the icons in `public/`, `features/auth/components/AuthMark.tsx`,
   [DESIGN.md](DESIGN.md) and [PRODUCT.md](PRODUCT.md).
4. Create your own repo, `git remote add origin <its URL>`, and push `main`.

Your own features go in their own files and reach the core through one list per kind, so a template update rarely
touches the same lines:

| Kind                        | List                                                                                                              |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Pages in the navigation     | `navGroupsConfig` and `tabBarConfig` in `src/config/nav-config.ts`                                                |
| Routes                      | a `PRODUCT_ROUTE` object spread into `ROUTE` in `src/const/routes.ts`                                             |
| Settings pages              | `SETTINGS_PAGES` in `src/features/settings/utils/settingsPages.ts`                                                |
| Onboarding steps            | `ONBOARDING_STEP_LIST` in `src/features/onboarding/utils/onboardingStepList.ts`, one per backend `OnboardingStep` |
| Strings                     | one JSON file per namespace in `src/i18n/locales/<locale>/`; the files are globbed, no list                       |
| Role features and approvals | spreads into the maps in `src/features/settings/utils/roleLabelKeys.ts`                                           |

## Pull template updates

```
git fetch template
git merge template/main
pnpm install && pnpm check
```

A conflict in `project-config.ts`, the lists above, `AuthMark.tsx`, the brand files, `DESIGN.md`, `PRODUCT.md` or
`README.md` keeps your lines.

## Read next

- [CONTRIBUTING.md](CONTRIBUTING.md): how to work here.
- [SECURITY.md](SECURITY.md): how to report a vulnerability.
- [DESIGN.md](DESIGN.md): UI tokens and rules.
- [docs/](docs/README.md): guides, such as switching the site to server rendering.

## License

[MIT](LICENSE)
