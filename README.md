# stanislaw.latwo.eu

Personal site of Stanislav Buchatskyi. Static site built with [Astro](https://astro.build), three language versions:

| URL | Language |
| --- | --- |
| `/` | Ukrainian |
| `/en/` | English |
| `/pl/` | Polish |

Old links with `?lang=en` / `?lang=pl` are redirected to `/en/` and `/pl/`.

## Editing content

- All texts: `src/content/uk.json`, `en.json`, `pl.json` (same structure in each file).
- Phone, email, social links: `src/site.ts`. The email link is shown only when `email` is filled in.
- SEO title/description per language and small interface words: `src/i18n.ts`.
- Photos: `src/assets/photos/`, company logos: `src/assets/logos/`, testimonial photos: `src/assets/avatars/`.
  Images are resized and converted to WebP at build time.
- Page layout: `src/components/Page.astro`, the 3D road: `src/components/Road3d.astro`, styles: `src/styles/global.css`.
- Everything that moves: `src/scripts/` (one small file per block, started from `main.ts`).
  The page reads completely without them.
- Rows in "Experience" open by default when `current` is `true`; a row without `link` or `period` simply omits them.

## Design

`DESIGN.md` is the design contract: palette, type, the road, what moves in each block and why,
what is banned, and the checks to run before handing work over. Read it before changing anything visual.

## Local run

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Deploy

Cloudflare Pages, project `stanislaw-site` in the account that holds the `latwo.eu` zone. Every push to `main` is built
(`npm run build`, output `dist/`) and published automatically; other branches get a preview address.
Node version: `.node-version`. Response headers: `public/_headers`.
