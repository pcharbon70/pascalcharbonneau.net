# pascalcharbonneau.me

Portfolio site, built with [Astro](https://astro.build) as static HTML.

The site's address is `pascalcharbonneau.me`, set by `site` in `astro.config.mjs`. The repository and the project names in `package.json` and `wrangler.jsonc` still use the original `.net` name.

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
| `npm run og-image` | Re-render the link preview image |

Requires Node 22.23.4 or later.

## Where content lives

| Content | Location |
| :-- | :-- |
| Name, hero text, about, contact links, experience | `src/data/site.ts` |
| Case studies (`/work/<name>/`) | `src/content/work/*.md` |
| Posts (`/writing/<name>/`) | `src/content/writing/*.md` |
| Resume PDF | `public/`, then set `resume` in `src/data/site.ts` |
| Link preview image | `scripts/og-image/template.html`, rendered to `public/og.png` |

Frontmatter fields for case studies and posts are defined in `src/content.config.ts`.

Text in `[square brackets]` is placeholder content. While `launched` is `false` in `src/data/site.ts`, every page carries a `noindex` tag; set it to `true` once the real content is in.

## Link preview image

`public/og.png` is the 1200 by 627 pixel image that LinkedIn, Slack and similar apps show when the site's address is pasted. Every page uses the same one.

To change it, edit the text in `scripts/og-image/template.html`, then run:

```sh
npm run og-image
```

The script renders the template with headless Chrome or Chromium; set `CHROME_PATH` if it is not on the `PATH`. The image uses the fonts installed on the machine that renders it. If the role line changes, update `ogRole` in `src/data/site.ts` too, since it is the image's text alternative.

The role line currently reads "Software Developer" as a stand-in until the hero's target role is decided.

## Quality checks

Every pull request runs these in CI (`.github/workflows/ci.yml`), and a failure blocks the merge:

| Check | Tool | Fails when |
| :-- | :-- | :-- |
| Dependency advisories | `npm audit` | An advisory of moderate severity or higher exists |
| Types | `astro check` | Any type error |
| Build | `astro build` | The site does not build |
| Internal links | [lychee](https://github.com/lycheeverse/lychee) | A link or anchor inside the site points nowhere |
| Performance, accessibility, best practices, SEO | [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) | Accessibility scores below 100, or any other category below 95, on any page |

External links are checked every Monday by `.github/workflows/links.yml`, so a site that goes down elsewhere does not block unrelated work.

Lighthouse and lychee run as GitHub Actions and are not project dependencies. To run Lighthouse locally against a fresh build:

```sh
npm run build && npx @lhci/cli autorun --config=./lighthouserc.cjs
```

Lighthouse's automated accessibility audit catches only part of WCAG. A manual pass with keyboard, screen reader and 200% zoom is still needed before launch.

**At launch:** remove `skipAudits: ['is-crawlable']` from `lighthouserc.cjs` when `launched` is set to `true`.

## Deployment

The site is set up to deploy to Cloudflare Workers as static files, with no Worker code. Cloudflare's Astro guide now directs new projects to Workers instead of Pages; both serve the same `dist/` folder and both read `public/_headers`.

| File | Purpose |
| :-- | :-- |
| `wrangler.jsonc` | Tells Cloudflare to serve `dist/` and to answer unknown paths with `404.html` |
| `public/_headers` | Security headers and long-lived caching for Astro's hashed assets |

To preview exactly what Cloudflare will serve, headers included:

```sh
npm run build && npx wrangler dev
```

### Content security policy

`public/_headers` sends a policy that allows only the site's own stylesheets, images, media and fonts. No JavaScript is allowed to run. Two consequences:

- CSS is built as external files (`inlineStylesheets: 'never'` in `astro.config.mjs`), and inline `style` attributes will not apply.
- Adding a script, an embed or a third-party font means editing the policy first.

### One-time setup

These steps happen in the Cloudflare and GoDaddy dashboards; menu labels may differ slightly.

1. **Add the domain to Cloudflare.** Create a Cloudflare account and add `pascalcharbonneau.me` as a site on the free plan. Cloudflare imports the existing DNS records; check that any email (MX) records came across before continuing.
2. **Point the domain at Cloudflare.** In GoDaddy, replace the domain's nameservers with the two Cloudflare gives. The registration stays at GoDaddy.
3. **Connect the repository.** In Workers & Pages, create a Worker by importing this GitHub repository. Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
4. **Turn on preview builds.** Under the Worker's Settings, Build, Branch control, enable preview builds so every pull request gets its own URL.
5. **Attach the domain.** Under the Worker's Settings, Domains, add `pascalcharbonneau.me`.
6. **Turn off script injection.** In the domain's settings, disable Email Address Obfuscation and Rocket Loader, and do not enable automatic Web Analytics injection. Each injects a script that the content security policy blocks; obfuscation in particular would break the email link.

Not decided yet: `Strict-Transport-Security`. It tells browsers to refuse plain HTTP for the domain for a set period and is awkward to undo, so it is left for launch.

## Dependency advisories

The site is kept at zero known advisories. CI fails if `npm audit` reports any of moderate severity or higher; low-severity ones are reported by `npm audit` locally but do not block a change.

`package.json` has an `overrides` block that forces two packages to newer versions than Astro asks for:

| Package | Forced to | Why |
| :-- | :-- | :-- |
| `css-what` | `^8.1.0` | Versions up to 8.0.0 have three moderate advisories ([GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4), [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942), [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff)) |
| `css-select` | `^7.0.0` | Versions up to 6.0.0 depend on the affected `css-what` |

Both reach the project through `astro` → `svgo`, an SVG optimiser that runs at build time, not in the visitor's browser.

Downgrading Astro was tried and rejected: `npm audit fix --force` proposes Astro 5.15.9, which clears these three advisories but brings in one critical and three high ones, including several in Astro itself.

Remove the overrides once `svgo` depends on the patched versions on its own. To check, delete the `overrides` block, run `npm install`, and see whether `npm audit` still reports nothing.
