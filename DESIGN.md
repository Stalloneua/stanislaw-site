# Design contract: stanislaw.latwo.eu

Read this before changing anything visual. It records the decisions the owner approved (26 Dec 2026)
so that the next person or agent extends the design instead of diluting it.
The full concept for this site and for latwo.eu lives in the document
«Концепт сайтів: Станіслав Бучацький і LATWO».

## What the page is for

- **Who it is about:** Stanislav Buchatskyi, who knows the car market from data and builds AI systems for the car business.
- **Who reads it:** owners and managers of car importers, dealers and logistics companies; journalists and event organisers.
- **The one action:** write to him. The button is called «Написати мені» / "Write to me" / "Napisz do mnie" everywhere.
- **What must never be cut:** his experience, career and every recommendation from real people.

## Palette: a road at night

| Token | Hex | Used for |
| --- | --- | --- |
| `--night` | `#11161C` | Hero, timeline, closing sections |
| `--road` | `#1F272F` | Road surface, cards on dark |
| `--asphalt` | `#1C252F` | Dark panels on light sections (gear gate) |
| `--paper` | `#E7E9E6` | Light sections; light text on dark |
| `--plate` | `#F6F7F4` | Alternate light sections, cards on paper |
| `--ink` | `#18212B` | Text and rules on light |
| `--body` | `#2C3740` | Long text on light |
| `--steel` | `#535F68` | Secondary text on light (5.4:1 on paper) |
| `--marking` | `#FFC21A` | The action button, the centre line, the chosen item |
| `--edge-line` | `#CFD5D2` | White road paint |

One accent only. Yellow is never used for text on light surfaces; on light it is a fill with ink text
and an ink outline (`.btn--go`).

## Type

- **Unbounded** (variable, self-hosted): the name, section titles, years, big figures. Weight 600 to 800.
- **Onest** (variable, self-hosted): everything else.
- Both cover Ukrainian and Polish. No third typeface, no monospace labels, no all-caps labels.
- Line length stays under about 64 characters for running text.

## Shape

- Buttons and chips are pills. Panels use `--radius-lg` (24px). Photos and small tiles use `--radius` (12px).
- Structure comes from rules (a 2px ink rule on top of a list, hairlines between rows), not from card grids.
  Cards exist only where something is handled as an object: the gear panel, a recommendation, the three "where to go" cards, the bio.
- No shadows on cards, no gradients as decoration.

## The signature: the road from the driver's seat

`src/components/Road3d.astro` draws a flat plane (1600 × 3600 px) laid down with `rotateX(90deg)` under a
520px perspective. The camera sits over the right lane. Years are painted on the asphalt, 880px apart.
Scripts move one element, `[data-road-track]`, along Y. Nothing else on the plane moves.

- **Hero** (`scripts/hero.ts`): the six years are painted three times in a row, so one lap of 5280px ends on
  the picture it began with. The road cruises at 190 px/s, a year button drives to that year, there is a pause button.
  It rests while off screen and when the tab is hidden.
- **Timeline** (`scripts/timeline.ts`): the same road with all 13 stops, driven by the page scroll.
  The stop that crosses the line at 45% of the screen is current, and its year is the nearest one on the road.

Do not add a second "wow" element. Everything around the road stays quiet.

## Motion map

Every motion has a job. There is no generic "fade up on scroll".

| Block | What moves | Why | How | With reduced motion |
| --- | --- | --- | --- | --- |
| Hero | Road cruises; drive to a year; pause | The career as a drive | WAAPI on one element | Stands still; a year button jumps |
| What runs today | One row opens at a time; a video plays in place after a click | Each system shows its proof | `<details name>` + CSS; `video.ts` | Opens at once |
| Expertise | Gear knob: out to neutral, across, into gear; panel changes | Six directions, one at a time | CSS transitions, `--spring` easing | Jumps |
| About | Two photos drift at different speeds | Depth | Motion `scroll()` | Still |
| Timeline | Road follows the scroll, current stop lights up | 13 stops along one road | Motion `springValue` | Road jumps stop to stop |
| Experience, cases | Row opens, plus turns into a cross | Details on demand | `<details>` + CSS | Opens at once |
| Cases | The "after" panel slides in from the lane line when a case opens | Before and after side by side | CSS animation | Still |
| Recommendations | Strip scrolls, drags, steps by buttons | 11 cards, signature always visible | Native scroll + pointer events | No smooth scroll |
| Data | Figure counts up, micro chart draws | The number is the point | `inView()` + CSS | Final state |
| Media | Outlet names loop slowly, stop on hover or focus | Many outlets in one line | CSS animation | Static, wrapped |
| Civic | Photo moves slower than its frame | Depth | Motion `scroll()` | Still |
| Outside work | Family tree draws by generation; the classic car photo tilts to the pointer | Genealogy; a car you want to walk around | CSS on SVG; Motion `springValue` | Drawn; still |
| Where to go | Cards lean to the pointer | Three ways out | Motion `springValue` | Still |
| Contact | Centre line runs to the contact buttons | The road ends here | CSS animation | Still |

Rules:
- Animate position and opacity only (the tree and the bars are the exceptions, and they are tiny).
- Anything that starts by itself can be paused or stops by itself (road: pause button; gear demo: one pass, stops on any touch; loop: stops on hover or focus).
- `motion` is used without React and without its `animate()` function: `scroll`, `inView`, `springValue`, `motionValue` only.
  `animate()` alone adds about 35 KB gzipped; the whole page script is about 11 KB gzipped. Keep it that way.

## Without scripts

The page must read completely with scripts off: the texts are in the HTML, the gear gate is hidden and its six
directions become a plain list, charts are drawn, the timeline is a list, rows open natively.
Scripts add the class `js` to `<html>` only after they load, so nothing is hidden if they fail.

## Content rules

- Texts live in `src/content/{uk,en,pl}.json` with the same structure; interface words in `src/i18n.ts`.
- First person. Plain verbs. A figure comes with its source link. No "unlock", "elevate", "your reliable partner".
- "First in Ukraine", "No. 1", "most cited" need a source link next to them. Several older texts still carry such
  claims without one: that is the owner's decision to keep or soften.
- The international group he advised is never named. Approved wording: «Консультував щодо авторинку України. Деталі під NDA».
- Data sources and collection methods are not named: say "auctions and marketplaces of China, the USA and Korea".
- Numbers and client facts on the first screen and in "What runs today" are confirmed by the owner before publication.

## Banned reflexes

Eyebrow labels over headings, one coloured word in a headline, 01/02/03 on things that are not a sequence
(the gear numbers are a real 1 to 6), gradient blobs, identical shadowed cards, emoji as icons, an arrow in every
button, monospace "tech" labels, a fade-in on every section.

## Before handing over

1. `npm run build`, then look at 375, 768, 1024 and 1440 px in all three languages. No horizontal scroll.
2. Reduced motion: nothing moves by itself, final states are shown.
3. Scripts off: everything readable.
4. Keyboard: focus is visible on dark and light; order follows the page.
5. Contrast of any new text pair is at least 4.5:1; tap targets at least 44px.
6. Compare with the live page: no link, section, language version or meta tag disappears by accident.

## Material in the page and where it came from

- "What runs today": a flow diagram and a sample chat (drawn, the caption says so), a screen of the public Dobrokar
  catalogue, the LATWO video about the autonomous media and a screen of the public Automarket Live dashboard. Screens
  are of public pages only; a third-party badge inside car photos is blurred. No screen of a client's CRM is used.
- "Talks and publications": the AUTO.RIA webinar and eight links, each with its outlet and year.
- "Outside work": an 1843 parish register entry from the owner's family archive and his own photo in a classic car.
- "Before / after" in the cases restates facts already in the case lists. It adds no new numbers.

## Still open

- A personal Telegram contact: the page links the Institute's channel instead.
- A photo for "Travel".
- Screens of the CRM itself on a demo stand with synthetic data. The test screens in the CRM repository are QA
  fixtures and are not fit for a public page.
