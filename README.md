# stanislaw.latwo.eu

Personal site of Stanislav Buchatskyi: the story, research, media work and ways to work together.
Astro, static output, no runtime dependencies. Ukrainian, Polish and English.

| Page | Ukrainian | Polish | English |
| --- | --- | --- | --- |
| home | `/` | `/pl/` | `/en/` |
| stock | `/oborotnist-avto/` | `/pl/rotacja-zapasu/` | `/en/inventory-turnover/` |
| ai | `/ai-dlia-avtobiznesu/` | `/pl/ai-dla-dealerow/` | `/en/automotive-ai/` |
| press | `/media/` | `/pl/media/` | `/en/media/` |

## Work on the site

```
npm ci
npm run dev      # local site
npm run build    # writes dist/
npm test         # calculator rules and the built pages; run after the build
```

## Where things are

- `src/content/{uk,pl,en}.ts` – all texts. Source links are written as `[[key|link text]]`, keys are in `src/sources.ts`.
- `src/routes.ts` – addresses, page titles and descriptions.
- `src/site.ts` – email, phone, social profiles, dates. Update `contentUpdated` when the texts change.
- `src/views/` – one file per page type; `src/components/` – shared parts.
- `src/lib/calculator.ts` – the inventory formula and number parsing.
- `src/lib/jsonld.ts` – structured data.
- `public/og/` – social covers. Redraw them with `scripts/covers.mjs` after changing names or titles.
- `archive/` – texts, logos and testimonials of the previous version. Not part of the build.

This is a personal site. LATWO is one of the projects in the story, not the owner of the site.

## Analytics

No service is connected. `src/lib/events.ts` sends `contact_intent`, `example_open`, `calculator_used`,
`source_open` and `speaker_bio_copy` to an empty handler; the file shows how to connect one.

## Publishing

Cloudflare Pages, project `stanislaw-site` in the account that holds the `latwo.eu` zone: `npm run build`, output `dist/`,
Node from `.node-version`, response headers from `public/_headers`. Every push to `main` goes to production, so finish
and check work on another branch first. Branch previews on `*.pages.dev` are closed to search engines.
