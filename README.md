# stanislaw.latwo.eu

Personal site of Stanislav Buchatskyi, an AI implementation expert with a focus on the car business:
what he does with AI, what he has built, his story, research and media work.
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
- `src/assets/people/` – portraits for the testimonials; the quotes are in the content files and must stay word for word.
- `archive/` – texts, logos and photos of the previous version. Not part of the build.

This is a personal site. It shows expertise in the first person through projects and method.
Offers, packages and prices belong on latwo.eu; here LATWO appears as a company he co-owns.

## Analytics

No service is connected. `src/lib/events.ts` sends `contact_intent`, `example_open`, `calculator_used`,
`source_open` and `speaker_bio_copy` to an empty handler; the file shows how to connect one.

## Publishing

Cloudflare Pages, project `stanislaw-site` in the account that holds the `latwo.eu` zone: `npm run build`, output `dist/`,
Node from `.node-version`, response headers from `public/_headers`. Every push to `main` goes to production, so finish
and check work on another branch first. Branch previews on `*.pages.dev` are closed to search engines.
