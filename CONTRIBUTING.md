# Contributing

Set up with the [README](README.md) quick start first.

## Before you code

- Read the coding standards in `.kiro/steering/coding-standards/`, in this order: web, frontend, universal.
- For UI, read [DESIGN.md](DESIGN.md).
- For a feature, read its product spec in `.kiro/steering/product-specs/`.

## Workflow

1. Branch off `main`. Name the branch with a type and a kebab subject: `feat/`, `fix/`, `refactor/`, `docs/`, `chore/`.
2. Commit small steps. Each message is one plain sentence with a capital letter that says what the commit does. Put detail in the body.
3. Open a pull request into `main`.
4. `main` is protected on GitHub: a pull request needs one approval, and force-push and deletion are blocked. The maintainer, Bilal (organization owner), approves pull requests.
5. CI in [amplify.yml](amplify.yml) runs in Amplify on each push. It is not a GitHub status check, so GitHub does not block a merge on it. Check the Amplify build before you merge.

## Local checks

- Lefthook runs checks on commit (Biome fixes, secret scan) and on push (typecheck, lint, knip, tests). It is a fast local net; CI is the gate.
- Never skip hooks with `--no-verify`.
- When a hook blocks a commit, fix what it flags, then `git add` the files and commit again. Common cases:
  - Tailwind classes out of order. Biome sorts safe cases; for an unsafe one, copy the expected order from the error.
  - `key={index}` in `.map()`. Use the item's own key.
  - `role="radio"` on a button. Use `aria-pressed` on buttons for a two-option control.
  - Locale parity. `zh-CN` needs every `en` key, including the plural forms `_one` and `_other`.
  - Design tokens. No raw `#hex` or `rgba(` in TSX; read the CSS variables and fade with `color-mix`.
  - betterleaks flags a secret. Do not allowlist it yourself. Ask the maintainer first.

## Where code goes

- **Feature folder** (`src/features/<area>/`): code that only one product area uses.
- **`components/`**: UI shared by two or more features, or by layouts and pages.
- **`hooks/`**: React hooks shared by two or more features.
- **`utils/`**: pure functions with no side effects, one per file.
- **`services/`**: side effects: storage, navigation, logger, document.
- **`api/`**: backend calls, one file per backend domain.

A feature never imports another feature. Components, hooks, utils, services, api, const, config and providers never import from `features/`.

| Thing                  | Form                          | Example                         |
| ---------------------- | ----------------------------- | ------------------------------- |
| Component              | PascalCase                    | `SignInForm.tsx`                |
| Hook                   | `use<Subject>.ts`             | `useSignIn.ts`                  |
| Util                   | camelCase, the export's name  | `parseWebsiteHost.ts`           |
| Service, config, const | kebab                         | `browser-storage.ts`            |
| Test                   | `__tests__/<File>.test.ts(x)` | `__tests__/SignInForm.test.tsx` |

## Recipes

- **Page**: add the route to `src/const/routes.ts`, a page in `src/pages/`, and a shell in `src/layouts/`. For a React island, use `client:only` and a skeleton.
- **shadcn component**: `pnpm dlx shadcn@latest add <name>`, then rename the file to PascalCase (`Button.tsx`) and follow the `<Name>Base` pattern.
- **Icon**: lucide first.
- **Translation**: add the key to both `en` and `zh-CN`. The parity test checks it.
- **Backend call**: a function in `src/api/<domain>-api.ts`, a typed error in `<domain>-error.ts`, and a query key in `src/const/query-keys.ts`.
- **Test**: a unit or component test in `__tests__/` beside the file. An end-to-end journey goes in `e2e/`.

## Tests

- `pnpm test` runs in pre-push and CI.
- `pnpm test:e2e` runs the browser journeys on demand, against your own test accounts from `.env`. Never share accounts.
- Anything the tests do not cover is checked by hand.

## Access

- GitHub: the maintainer adds you to the GitHub organization and gives you read access to `platform-config`. Make your own GitHub token for `GITHUB_TOKEN`; do not share it.
- Test accounts are self-service. Sign up on the `main` site with your own email, then invite a second email you own as the member. Put both in `.env`.

## Releases

Run `pnpm release` or `pnpm release:tag` (scripts in `scripts/release/`). The CHANGELOG changes only at release. Never push `prod` by hand.

## Agents

AI agents follow the same rules. The steering in `.kiro/` loads them automatically.
