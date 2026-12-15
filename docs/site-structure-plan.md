# Site structure plan

This plan follows from the research report in [`reports/Effective developer portfolio websites.md`](../reports/Effective%20developer%20portfolio%20websites.md).

The site is small: one scannable home page, a few deep case-study pages, and little else. The report's central finding is that most readers give the site under a minute, so the home page carries the whole pitch and everything else is depth for the reader who clicks through.

## Pages

| Route | Purpose | Main reader |
|---|---|---|
| `/` | The whole pitch on one page | Anyone vetting the candidate; under a minute |
| `/work/<slug>` | One case study each, two to four in total | Engineer or hiring manager preparing an interview |
| `/work` | Archive of other projects as a plain list | The curious reader; keeps the home page curated |
| `/writing` and `/writing/<slug>` | Two or three substantial technical posts | Same as case studies |
| `/resume.pdf` | Downloadable resume that can be tailored per application | Recruiter, applicant tracking |
| `404` | Links back to home and work | — |

Left out on purpose: a separate About page, a contact form, and a skills page. About is a short home-page section, contact is a plain email link, and technologies are attached to each role instead of listed on their own.

## Home page, top to bottom

1. **Hero:** name, target role, one provable claim, a proof line (years, domain, named employers), and one link to the best work. No greeting and no entrance animation.
2. **Selected work:** two to four cards, each with a heading that states the result (in the style of "Payments API: 40% fewer failed charges") and links to the case study.
3. **Experience:** dated entries with linked employers and public products, technology tags per role, and the resume link.
4. **About:** one short paragraph on how I work and what I'm looking for, plus one or two named quotes from managers or clients if available.
5. **Writing:** three or four post links.
6. **Contact:** email, LinkedIn, GitHub.

## Case study template

Every case study uses the same order, so a reader learns the layout once:

1. Result first, with a number.
2. The problem and its context. Where an NDA applies, the client is anonymised by sector and scale, and the entry is labelled as such.
3. My role and who I worked with.
4. Constraints.
5. Options rejected and why. This is the part interviewers ask about.
6. What I would do differently.
7. Proof: a link to something hosted elsewhere (store listing, live product, merged pull request). Mobile apps get a store link and a short muted screen recording.

## Built in from the start

- **Speed:** static, server-rendered HTML with little or no JavaScript on content pages; under about 500 KB initial weight.
- **Accessibility:** WCAG 2.2 AA, keyboard navigation, visible focus, motion behind `prefers-reduced-motion`.
- **Phone first:** works at 320 px and inside the LinkedIn and Slack in-app browsers.
- **Findability:** a 1200×627 link preview image per page, plus `WebSite` and `ProfilePage` structured data on the home page.
- **Upkeep:** link, performance and accessibility checks in CI.

## Build order

1. Skeleton with the CI checks, deployed empty on the domain.
2. Home page hero and experience, plus the resume. The site is already useful at this point.
3. Case study template and the first case study, then the rest.
4. About quotes, link previews and structured data.
5. Writing section.
6. Optional personality: dark mode, one distinctive visual idea.

## Content still needed

The structure comes from the research; the content is the bottleneck.

- Target role and the one claim for the hero.
- Employment history with dates, and which employers and products can be named.
- Two to four candidate projects for case studies, with any numbers available and what is under NDA.
- Any mobile apps with live store listings.

## Open decisions

- **"Web and mobile":** the plan assumes one responsive website that presents a web and mobile developer, not a website plus a separate native app. The report argues against a separate app.
- **Stack:** the report favours a static site generator, with Astro the most recommended. Astro is the working choice unless another stack is worth showcasing.
