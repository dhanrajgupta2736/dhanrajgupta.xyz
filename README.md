# dhanrajgupta.xyz

Portfolio of Dhanraj Gupta: cloud security & Web3 infrastructure. Static site built with [Astro](https://astro.build), deployed from GitHub to Cloudflare Pages.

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
npm run preview:cf   # serve dist/ the way Cloudflare Pages will (redirects + headers)
npm run og           # re-render public/og.png and favicons (needs Chrome or Edge)
```

## Deploy

Cloudflare Pages builds the site from this GitHub repo. Every push to `main` runs `npm run build` (Node version from `.nvmrc`) and publishes `dist/`, usually within two minutes. Pushes to other branches get their own preview URL.

```bash
git add -A
git commit -m "Describe the change"
git push
```

To roll back: Cloudflare dashboard → Workers & Pages → the project → Deployments → pick an earlier deployment → "Rollback to this deployment".

## What else ships in `public/`

- **Legacy apps** (`credchain-*.html`, `credchain-config.js`, `GradeVault-*.html`, `securevault/`): copied byte-for-byte from the old site by `scripts/mirror_legacy.py`, minus Cloudflare's injected analytics tag, so the same URLs keep working.
- **`Dhanraj_Gupta_Resume.pdf`**: the one-page résumé served at `/Dhanraj_Gupta_Resume.pdf` and `/resume`.
- **`_redirects`**: `/credchain` → `/credchain-issue` (the old résumé linked there), `/resume`, and a fix for SecureVault's root-level `/pages/*` redirects.
- **`_headers`**: a strict Content-Security-Policy, HSTS, frame and permissions headers on `/` and `/links` only. The legacy apps load third-party scripts, so they keep Cloudflare's defaults. Because the CSP blocks inline code, keep all scripts and styles in `src/` (Astro bundles them into files).

Old shared links like `dhanrajgupta.xyz/#exchanges` and `/#wallets` are redirected to `/links` by `src/scripts/site.ts`.

## Contact form

The form posts to Formspree (`profile.formEndpoint`). If you change the endpoint, also update `connect-src` and `form-action` in `public/_headers`.
