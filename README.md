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

The site is static files served by Caddy on the `codex-main` server (`167.233.151.237`), where the DNS record of
`stanislaw.latwo.eu` points. Releases live side by side in `/srv/stanislaw-releases/<commit>`, and the `current` link
names the one that is served. Caddy reads the link on every request, so a release or a rollback is one link change
with no reload.

A release is a job in the `Dobrokar/ops` repository and needs the owner's approval, like every server change:

1. `npm ci && npm run build`, then pack `dist/` as `payload/stanislaw-site-<commit>.tar.gz` in `Dobrokar/ops`.
2. Add `jobs/<date>-stanislaw-site-release.sh`: it checks the archive hash, unpacks it into
   `/srv/stanislaw-releases/<commit>`, checks that Caddy can read it and moves the `current` link.
3. To roll back, a job points `current` at the previous commit folder. Old releases stay on the server.

Nothing is published by a push to this repository. `public/_headers` is not read by Caddy; response headers are set in
`/etc/caddy/latwo.d/stanislaw-site.caddy` on the server.
