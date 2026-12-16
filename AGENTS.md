## Project

This is a personal portfolio site, built as static HTML with Astro.

- **Structure:** follow [`docs/site-structure-plan.md`](docs/site-structure-plan.md) for pages, home page order and the case study template. The reasoning is in [`reports/`](reports/).
- **Content:** site-wide text is in `src/data/site.ts`; case studies and posts are Markdown files under `src/content/`. Text in `[square brackets]` is a placeholder. Do not invent biographical facts, employers, metrics or quotes; ask for them.
- **No client JavaScript, no inline styles:** the Content-Security-Policy in `public/_headers` blocks scripts and inline `style` attributes. Read "Deployment" in the README before adding a script, embed or third-party asset.
- **Accessibility:** target WCAG 2.2 AA. Keep the skip link, visible focus styles, semantic headings and reduced-motion handling.
- **Dependencies:** `npm audit` must report nothing of moderate severity or higher. Read "Dependency advisories" in the README before changing `overrides` or the Astro version.
- **Before finishing a change:** run `npm run check` and `npm run build`. CI also checks internal links and Lighthouse scores; see "Quality checks" in the README.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
