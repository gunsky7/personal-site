# gunawansaleh.my.id

My Personal website, Senior Software Engineer. A portfolio site,
dark only, bilingual (English / Bahasa Indonesia).

Live: https://gunawansaleh.my.id

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS
- Inter + JetBrains Mono via `next/font`
- pnpm

## Routes

- English: `/`, `/about`, `/projects`, `/contact`
- Indonesian: `/id`, `/id/about`, `/id/projects`, `/id/contact`

Every string lives in `src/content/dictionary.ts` as one typed record per locale,
so a missing Indonesian string fails `pnpm typecheck`.

## Getting started

```bash
pnpm install
pnpm dev
```

## Scripts

```bash
pnpm dev          # local dev server
pnpm build        # production build
pnpm lint         # eslint
pnpm typecheck    # tsc --noEmit
```

## Deployment

Built as a static export (`output: 'export'`); `pnpm build` writes the site to `out/`.

`wrangler.jsonc` points Workers static assets at `out/`, so the build output is
uploaded as-is: no Worker script, no runtime. Pushing to `main` runs
`pnpm build` (via `build.command`) and redeploys. DNS, TLS, and the custom domain
all live in the same Cloudflare zone, and `public/_headers` is copied into `out/`
by Next and applied at the edge.

## License

Code is licensed under the [MIT License](./LICENSE). Personal copy and content are all rights reserved.

