# dhanrajgupta.xyz

Portfolio of Dhanraj Gupta: cloud security & Web3 infrastructure. Static site built with [Astro](https://astro.build), deployed from GitHub to Cloudflare Workers.

## Edit the content

Most of what visitors read lives in `src/data/`. Change a file there and push; you don't need to touch the components. Section headings and the About paragraphs are in `src/components/`.

| File | What it controls |
| --- | --- |
| `profile.ts` | Name, email, availability line, education, social links, the "Now" card |
| `projects.ts` | The four featured projects and the "More builds" grid |
| `credentials.ts` | Highlight cards and the certificate list (add new certs here) |
| `journey.ts` | Timeline blocks, newest first |
| `stack.ts` | Stack section and the "Shipped on" logo strip |
| `onchain.ts` | Node networks, node duties and crypto stats |
| `links.ts` | Referral and wallet links on `/links` |

Project screenshots are in `src/assets/projects/`. Replace a file with the same name to update it.

## Commands

```bash
npm install          # once
npm run dev          # local dev server at http://localhost:4321
npm run build        # production build into dist/
npm run check        # type and template checks
npm run preview:cf   # build, then serve dist/ the way Cloudflare will (redirects, headers, 404 page)
npm run og           # re-render public/og.png and favicons (needs `npm run dev` running, and Chrome or Edge)
```

## Deploy

The site runs on Cloudflare Workers as static assets only (no Worker script); `wrangler.jsonc` holds the settings. Workers Builds is connected to this GitHub repo: every push to `main` runs `npm run build` (Node version from `.nvmrc`), then `npx wrangler deploy` uploads `dist/`. It's usually live within two minutes.

```bash
git add -A
git commit -m "Describe the change"
git push
```

The Worker name in `wrangler.jsonc` (`dhanrajgupta-xyz`) must match the Worker in the Cloudflare dashboard, or the build fails.

To roll back: Cloudflare dashboard → Workers & Pages → `dhanrajgupta-xyz` → Deployments → pick an earlier version → Rollback.

## What else ships in `public/`

- **Legacy apps** (`credchain-*.html`, `credchain-config.js`, `GradeVault-*.html`, `securevault/`): copied byte-for-byte from the old site by `scripts/mirror_legacy.py`, minus Cloudflare's injected analytics tag, so the same URLs keep working.
- **`Dhanraj_Gupta_Resume.pdf`**: the one-page résumé served at `/Dhanraj_Gupta_Resume.pdf` and `/resume`.
- **`_redirects`**: `/credchain` → `/credchain-issue` (the old résumé linked there), `/resume`, and a fix for SecureVault's root-level `/pages/*` redirects.
- **`_headers`**: `nosniff` and a referrer policy on every path, plus a strict Content-Security-Policy, HSTS, frame and permissions headers on `/` and `/links`. The legacy apps load third-party scripts, so they only get the first two. Because the CSP blocks inline code, keep all scripts and styles in `src/` (Astro bundles them into files).

Old shared links like `dhanrajgupta.xyz/#exchanges` and `/#wallets` are redirected to `/links` by `src/scripts/site.ts`.

## Contact form

The form posts to Formspree (`profile.formEndpoint`). If you change the endpoint, also update `connect-src` and `form-action` in `public/_headers`.
