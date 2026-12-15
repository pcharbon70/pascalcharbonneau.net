# pascalcharbonneau.net

Portfolio site, built with [Astro](https://astro.build) as static HTML.

The structure follows [`docs/site-structure-plan.md`](docs/site-structure-plan.md), which is based on the research in [`reports/`](reports/).

## Commands

| Command | Action |
| :-- | :-- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server at `localhost:4321` |
| `npm run check` | Type-check Astro and TypeScript files |
| `npm run build` | Build the site to `dist/` |
| `npm run preview` | Serve the built site locally |
| `npm audit` | Check dependencies for known advisories |

Requires Node 22.23.4 or later.

## Where content lives

| Content | Location |
| :-- | :-- |
| Name, hero text, about, contact links, experience | `src/data/site.ts` |
| Case studies (`/work/<name>/`) | `src/content/work/*.md` |
| Posts (`/writing/<name>/`) | `src/content/writing/*.md` |
| Resume PDF | `public/`, then set `resume` in `src/data/site.ts` |

Frontmatter fields for case studies and posts are defined in `src/content.config.ts`.

Text in `[square brackets]` is placeholder content. While `launched` is `false` in `src/data/site.ts`, every page carries a `noindex` tag; set it to `true` once the real content is in.

## Dependency advisories

The site is kept at zero known advisories, and CI fails if `npm audit` reports any.

`package.json` has an `overrides` block that forces two packages to newer versions than Astro asks for:

| Package | Forced to | Why |
| :-- | :-- | :-- |
| `css-what` | `^8.1.0` | Versions up to 8.0.0 have three moderate advisories ([GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4), [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942), [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff)) |
| `css-select` | `^7.0.0` | Versions up to 6.0.0 depend on the affected `css-what` |

Both reach the project through `astro` → `svgo`, an SVG optimiser that runs at build time, not in the visitor's browser.

Downgrading Astro was tried and rejected: `npm audit fix --force` proposes Astro 5.15.9, which clears these three advisories but brings in one critical and three high ones, including several in Astro itself.

Remove the overrides once `svgo` depends on the patched versions on its own. To check, delete the `overrides` block, run `npm install`, and see whether `npm audit` still reports nothing.
