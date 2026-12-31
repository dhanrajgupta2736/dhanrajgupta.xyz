# dhanrajgupta.xyz

Portfolio of Dhanraj Gupta: cloud security & Web3 infrastructure. Static site built with [Astro](https://astro.build), hosted on Cloudflare Pages.

## Edit the content

Everything visitors read lives in `src/data/`. Change a file there and rebuild; you don't need to touch the components.

| File | What it controls |
| --- | --- |
| `profile.ts` | Name, email, availability line, education, social links |
| `projects.ts` | The four featured projects and the "More builds" grid |
| `credentials.ts` | Highlight cards and the certificate list (add new certs here) |
| `journey.ts` | Timeline blocks, newest first |
| `stack.ts` | Stack section and the "Shipped on" logo strip |
| `onchain.ts` | Node networks, crypto stats, #ChainSeSamjho posts (add post URLs in `href`) |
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

## Deploy to Cloudflare Pages

**Direct upload (current setup):**

```bash
npx wrangler@4 login                    # opens the browser once
npx wrangler@4 pages project list       # find the project that serves dhanrajgupta.xyz
npm run build
npx wrangler@4 pages deploy dist --project-name <that-project>
```

Rollback: Cloudflare dashboard → Workers & Pages → the project → Deployments → pick the previous deployment → "Rollback to this deployment".

**Git integration (alternative):** push this folder to a GitHub repo and connect it in Cloudflare Pages with build command `npm run build`, output directory `dist`, and Node 24 (from `.nvmrc`).

## What else ships in `public/`

- **Legacy apps** (`credchain-*.html`, `credchain-config.js`, `GradeVault-*.html`, `securevault/`): copied byte-for-byte from the live site by `scripts/mirror_legacy.py`, minus Cloudflare's injected analytics tag, so the same URLs keep working after a redeploy.
- **`Dhanraj_Gupta_Resume.pdf`**: the one-page résumé served at `/Dhanraj_Gupta_Resume.pdf` and `/resume`.
- **`_redirects`**: `/credchain` → `/credchain-issue` (the old résumé linked there), `/resume`, and a fix for SecureVault's root-level `/pages/*` redirects.
- **`_headers`**: a strict Content-Security-Policy, HSTS, frame and permissions headers on `/` and `/links` only. The legacy apps load third-party scripts, so they keep Cloudflare's defaults. Because the CSP blocks inline code, keep all scripts and styles in `src/` (Astro bundles them into files).

Old shared links like `dhanrajgupta.xyz/#exchanges` and `/#wallets` are redirected to `/links` by `src/scripts/site.ts`.

## Contact form

The form posts to Formspree (`profile.formEndpoint`). If you change the endpoint, also update `connect-src` and `form-action` in `public/_headers`.
