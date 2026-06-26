# Agent Guide for `web-manager`

> This file is written for AI coding agents. It assumes no prior knowledge of the project.

## Project Overview

`web-manager` is a browser-based management/admin UI scaffolded with the Svelte CLI (`sv`). It is built on **SvelteKit 2**, **Svelte 5**, **TypeScript**, **Tailwind CSS v4**, and **Vite 8**, and is configured to output a **static site** via `@sveltejs/adapter-static`.

The project is in an early, work-in-progress state. The README includes Chinese labels for planned component categories (e.g., "UI基座", "表格+表单", "大屏图表", "地图"), while source code and configuration are in English.

## Technology Stack

| Layer                   | Technology                                                            | Notes                                                                  |
| ----------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Framework               | SvelteKit 2.63+                                                       | File-based routing, static adapter.                                    |
| UI Library              | Svelte 5.56+                                                          | Runes mode is **forced** for all project files (see `vite.config.ts`). |
| Language                | TypeScript 6.0+                                                       | Strict mode enabled; `allowJs`/`checkJs` enabled.                      |
| Styling                 | Tailwind CSS 4.3                                                      | Tailwind v4 `@import 'tailwindcss'` syntax.                            |
| Forms Plugin            | `@tailwindcss/forms`                                                  | Loaded via `@plugin '@tailwindcss/forms'`.                             |
| Build Tool              | Vite 8.0+                                                             | Configured in `vite.config.ts`.                                        |
| Static Adapter          | `@sveltejs/adapter-static`                                            | Produces a static site in `/build`.                                    |
| Markdown                | `mdsvex`                                                              | `.svx` and `.md` files are treated as Svelte components.               |
| UI Components           | `shadcn-svelte` 1.3+                                                  | Base component library.                                                |
| Tables / Virtualization | `@tanstack/svelte-table`, `@tanstack/svelte-virtual`                  | Alpha table + virtualizer.                                             |
| Forms / Validation      | `sveltekit-superforms`, `formsnap`, `zod`                             | Server/client form handling and validation.                            |
| Charts                  | `layerchart`, `echarts`                                               | Dashboard / big-screen charting.                                       |
| Maps                    | `svelte-maplibre`                                                     | MapLibre GL integration.                                               |
| Drag-and-drop / Flow    | `@xyflow/svelte`                                                      | Workflow / model builders.                                             |
| Auth                    | `better-auth`, `@fire-shield/sveltekit`                               | Installed as dependencies but **not yet configured** in code.          |
| Data Fetching           | `sswr`                                                                | Svelte wrapper for `swr`-style caching.                                |
| Linting                 | ESLint 10 + `typescript-eslint` + `eslint-plugin-svelte`              | Config in `eslint.config.js`.                                          |
| Formatting              | Prettier 3 + `prettier-plugin-svelte` + `prettier-plugin-tailwindcss` | Config in `.prettierrc`.                                               |

## Project Structure

```
.
├── src/
│   ├── app.d.ts              # Global App namespace types
│   ├── app.html              # HTML app shell
│   ├── lib/                  # Shared code imported via `$lib/...`
│   │   ├── app-services/     # (empty) intended for API/service modules
│   │   ├── app-types/        # (empty) intended for domain/app-specific types
│   │   ├── common/           # (empty) intended for generic helpers
│   │   ├── components/       # Reusable UI components (e.g., Button)
│   │   ├── hooks/            # (empty) intended for Svelte actions/hooks
│   │   ├── icons/            # Icon components, SVG files, and registry
│   │   │   ├── components/   # Svelte icon components
│   │   │   ├── svgs/         # Raw .svg files imported as components
│   │   │   ├── Icon.svelte   # Unified icon wrapper
│   │   │   └── SvgIcon.svelte # Direct .svg file renderer
│   │   ├── images/           # Static image assets
│   │   ├── page-components/  # Top-level page chrome: AppHeader, AppHeaderMenu, AppLeftMenu, AppAvatar, AppInfo
│   │   ├── page-styles/      # Global styles and theme metadata
│   │   │   ├── app.css       # Tailwind CSS entry point
│   │   │   ├── index.scss    # Additional global SCSS styles
│   │   │   └── index.ts      # Theme list (e.g., default, wintry)
│   │   ├── types/            # (empty) intended for shared TypeScript types
│   │   └── utils/            # (empty) intended for utility functions
│   └── routes/               # SvelteKit routes
│       ├── (pages)/          # (empty) route group for standard pages
│       ├── (window)/         # (empty) route group for window/modal-style pages
│       ├── +layout.svelte    # Root layout: imports menu.json, renders header + left sidebar
│       ├── menu.json         # Application menu data (max 3 levels)
│       └── +page.ts          # Prerenders the home page
├── static/                   # Static assets copied to build output
├── .env                      # Environment variables (not committed)
├── .gitignore
├── .npmrc                    # `engine-strict=true`
├── .prettierrc
├── .prettierignore
├── eslint.config.js
├── package.json
├── package-lock.json         # npm lockfile present
├── tsconfig.json
└── vite.config.ts
```

### Important Paths and Aliases

- `$lib` → `src/lib`
- `$env/static/public` → public environment variables (must be prefixed with `PUBLIC_`)
- `$env/static/private` → server-only environment variables

## Build, Development, and Quality Commands

All commands are defined in `package.json`:

```bash
# Install dependencies
npm install

# Start the Vite dev server
npm run dev

# Build a production static site
npm run build

# Preview the production build locally
npm run preview

# Sync SvelteKit generated types and run type checking
npm run check

# Same as above, but watch mode
npm run check:watch

# Lint and format check
npm run lint

# Auto-format the whole project
npm run format
```

> **Note:** `npm run check`, `npm run build`, and `npm run lint` now all pass.

## Code Style and Conventions

- **Language**: Source code is in English.
- **Indentation**: Tabs (configured in `.prettierrc`).
- **Quotes**: Single quotes.
- **Trailing commas**: Disabled.
- **Print width**: 100 characters.
- **Svelte mode**: Runes mode is forced for every file outside `node_modules` in `vite.config.ts`. Do not use legacy Svelte patterns (no `$:`, no `export let` props, no `on:click`, no `<slot>`).
- **Props**: Use `$props()`.
- **State**: Use `$state()` for reactive values; prefer `$derived()` over `$effect()` for computed values.
- **Events**: Use attribute-style event handlers, e.g., `onclick={() => ...}`.
- **Slots**: Use `{#snippet ...}` and `{@render ...}` instead of `<slot>`.
- **Tailwind stylesheet**: `.prettierrc` points `tailwindStylesheet` to `./src/lib/page-styles/app.css` for class sorting.
- **Class merging**: Use `cn(...)` from `$lib/utils/cn.js` (built on `clsx` + `tailwind-merge`) to merge Tailwind classes in components.
- **Icons**: Icons can be used in two forms:
  - **Svelte components** in `src/lib/icons/components/` for hand-tuned icons.
  - **Raw `.svg` files** in `src/lib/icons/svgs/`, imported as components via `@poppanator/sveltekit-svg`.
  - Use the `Icon` wrapper from `$lib/icons/` to select an icon by name. It defaults to component mode and falls back to `.svg` files. Pass `source="component"` or `source="svg"` to force one form. All icon components accept `class`, `size`, `stroke`, and `fill` props for easy styling.

### Pre-commit Quality Checks

When the build/lint issues are resolved, run:

```bash
npm run check    # TypeScript + Svelte checking
npm run lint     # Prettier + ESLint
```

## Environment Variables

Public environment variables are exposed to the client via `$env/static/public` and must be prefixed with `PUBLIC_`.

Currently known public variable:

- `PUBLIC_SYSTEM_TITLE` — Used in `src/routes/+layout.svelte`, `src/lib/page-components/AppAvatar.svelte`, and `src/lib/page-components/AppInfo.svelte` to set the page title and header branding.

Server-only secrets should use `$env/static/private` and must **not** be prefixed with `PUBLIC_`. The `.env` file is ignored by Git; do not commit secrets.

## Routing and Rendering

- The root layout (`src/routes/+layout.svelte`) wraps every route with `AppHeader` and the document title.
- The root layout load file (`src/routes/+layout.ts`) sets `export const prerender = true;`, so all pages are prerendered by default.
- The home page (`src/routes/+page.ts`) also sets `export const prerender = true;`.
- Two route groups exist:
  - `(pages)/` — standard full-page routes (contains sample pages)
  - `(window)/` — intended for windowed/modal-style routes
- Because the project uses `@sveltejs/adapter-static`, dynamic server-rendered routes and API endpoints (`+page.server.ts`, `+server.ts`) will fail the build unless they are marked for prerendering or excluded from the static output. Remove or override `prerender` in `src/routes/+layout.ts` if you need dynamic routes.

## Authentication and Security Considerations

- `better-auth` and `@fire-shield/sveltekit` are installed but **not yet wired up**. If you implement authentication, use SvelteKit server hooks and store secrets in `$env/static/private`.
- Do not expose secrets in client code. Use `$env/static/private` for server-only values.
- Do not commit `.env` files. `.gitignore` already excludes them.
- `robots.txt` allows all crawlers by default.

## Deployment

1. Run `npm run build` to produce a static site in `/build`.
2. Serve the contents of `/build` with any static file host (Nginx, Apache, GitHub Pages, Netlify, Vercel, Cloudflare Pages, etc.).
3. If deploying to a non-root path, configure the `paths.base` option in `svelte.config.js` (currently no base path is set).

> **Note:** Resolve the [known build issue](#known-issues) before deploying.

## Known Issues

Resolved:

1. **Tailwind stylesheet path**: `.prettierrc` now points `tailwindStylesheet` to `./src/lib/page-styles/app.css`.
2. **AppHeader SCSS comments**: `AppHeader.svelte` no longer uses `lang="scss"` or `//` comments; it uses Tailwind utility classes instead.

Current:

- There is **no test framework configured yet**. The generated `tsconfig.json` references `../test/**` and `../tests/**`, but those directories do not exist.

## Notes for AI Agents

- This project is very early. Many `src/lib/` and `src/routes/` directories are empty placeholders. Verify a directory's contents before assuming it already contains logic.
- Always follow Svelte 5 runes-mode conventions; legacy Svelte 4 patterns will break or behave unexpectedly because runes mode is forced.
- Use Tailwind v4 import syntax (`@import 'tailwindcss'`) only in files processed by the Tailwind plugin, not in files that are preprocessed by Sass first.
- Keep components modular under `src/lib/components/` and reserve `src/lib/page-components/` for top-level layout/page chrome components.
- When adding new dependencies, prefer npm commands consistent with the existing `package-lock.json`. If you introduce pnpm-specific features, update lockfile handling accordingly.
- There is **no test framework configured yet**. The generated `tsconfig.json` references `../test/**` and `../tests/**`, but those directories do not exist.
