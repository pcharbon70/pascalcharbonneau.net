# Design, performance, accessibility, mobile experience and discoverability of developer portfolio websites (as of December 2026)

Note on evidence quality: the performance, accessibility and search sections rest on primary sources (web.dev, W3C, WebAIM, HTTP Archive, Google Search Central, Apple, NN/g) that were fetched directly. The visual-design, tech-stack and "what reviewers do" sections rest mostly on practitioner blogs and forum comments surfaced through search summaries; those are marked as anecdotal. Almost all speed-to-abandonment research is from e-commerce and publishing, not hiring; applying it to portfolio reviewers is an inference.

## 1. Page speed, abandonment and a reasonable performance budget

### Takeaway
Core Web Vitals thresholds are unchanged in 2026 (LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1 at the 75th percentile), and the widely quoted speed/abandonment statistics are 2016-2020 e-commerce figures that should be cited with their age and context. A mostly static portfolio has no excuse to miss these thresholds: the median home page is about 2.6 MB on mobile and only about half of sites pass, so a sub-500 KB portfolio that passes comfortably is an easy way to be better than typical.

### Cited Findings
- Core Web Vitals "good" / "poor" thresholds: LCP <= 2.5 s / > 4 s; INP <= 200 ms / > 500 ms; CLS <= 0.1 / > 0.25. A site is rated on the 75th percentile of page views: "good" if at least 75% of views meet the good threshold. Page last updated 7 May 2025; no 2026 change to the values was found. — [web.dev: How the Core Web Vitals thresholds were defined](https://web.dev/articles/defining-core-web-vitals-thresholds)
- INP replaced First Input Delay as the responsiveness Core Web Vital in March 2024, so any guidance quoting FID is out of date. — [corewebvitals.io](https://corewebvitals.io/core-web-vitals)
- Perception research behind the thresholds: users start to lose focus somewhere between roughly 0.3 and 3 s of waiting (Card, Miller, Newell); delays up to about 100 ms feel caused by the user's own input, and over 200 ms do not; touchscreen button feedback at <= 85 ms seemed simultaneous 75% of the time, quality fell between 100 and 150 ms and was very low at 300 ms. — [web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds)
- Google/SOASTA: "the probability of bounce increases 32% as page load time goes from 1 second to 3 seconds". This is a relative increase in predicted bounce probability, not an absolute bounce rate. The same model (a neural network described as 90% accurate) gives +123% for 1 s to 10 s. Secondary sources date the study inconsistently as 2016 or 2017. — [Think with Google](https://thinkwithgoogle.com/data/page-load-time-statistics); [Google mobile page speed benchmarks PDF](https://thinkwithgoogle.com/_qs/documents/57/mobile-page-speed-new-industry-benchmarks.pdf)
- Deloitte "Milliseconds Make Millions" (2020, commissioned by Google, data from Fifty-Five): 37 retail, travel, luxury and lead-generation brands in Europe and the US over 4 weeks, mobile only. A 0.1 s mobile speed improvement was associated with +8.4% retail conversions and +9.2% average order value; +10% conversions for travel; bounce rate improved 5.7% (retail) and 5.4% (travel) on product listing pages, 8.3% on lead-generation informational pages, and up to 6.5% on travel home pages. — [Deloitte report PDF](https://www2.deloitte.com/content/dam/Deloitte/ie/Documents/Consulting/Milliseconds_Make_Millions_report.pdf); [web.dev case study](https://web.dev/case-studies/milliseconds-make-millions)
- Caveat on Deloitte: the 0.1 s improvement was measured across four metrics including First Meaningful Paint, which is now deprecated; web.dev says to use LCP instead. — [web.dev case study](https://web.dev/case-studies/milliseconds-make-millions)
- State of the web, 2025 Web Almanac (July 2025 crawl): 48% of mobile sites pass Core Web Vitals (36% in 2023, 44% in 2024); 51% of the top 1,000 mobile sites pass. — [Web Almanac 2025, Performance](https://almanac.httparchive.org/en/2025/performance)
- Median home page weight in 2025: 2,862 KB desktop, 2,559 KB mobile. Mobile medians by type: JavaScript 632 KB, images 911 KB, fonts 122 KB, CSS 77 KB, HTML 22 KB; 75 requests. 90th percentile home page: 11,406 KB total and 1,979 KB of JavaScript. — [Web Almanac 2025, Page Weight](https://almanac.httparchive.org/en/2025/page-weight)
- Practitioner claim (unsourced blog advice, not research): "Your portfolio should load in under 2 seconds. If a hiring manager has to wait for your site to load, they'll just move on." — [DEV Community guide](https://dev.to/__be2942592/how-to-build-a-developer-portfolio-that-actually-gets-you-hired-2026-6kn)

### Inferences
- A defensible portfolio budget, derived from the figures above rather than from any single source: lab LCP under about 1.5 s on throttled mobile (field LCP well inside 2.5 s), CLS under 0.05, INP under 100 ms, total initial page weight under about 500 KB (a fifth of the mobile median), JavaScript under about 100 KB or zero on content pages, one or two self-hosted font files (the median site ships 122 KB of fonts), and every image sized, lazy-loaded below the fold and given width/height to prevent layout shift.
- The Google/SOASTA and Deloitte numbers measure shoppers, not reviewers. The transferable point is directional: abandonment rises steeply in the first few seconds, and a reviewer working through a stack of applicants has even less reason to wait than a shopper.
- A personal site rarely has enough Chrome traffic to appear in the Chrome UX Report, so the "75th percentile of real users" test usually cannot be measured in the field. Lab testing (Lighthouse, WebPageTest on a throttled mid-range phone profile) is the practical substitute.
- Because a web developer's site is itself a work sample, a failing Lighthouse score is a self-inflicted negative signal in a way it would not be for, say, a backend engineer's blog.

### Gaps
- The often-quoted "53% of mobile visits are abandoned if a page takes longer than 3 seconds" (attributed to Google/DoubleClick, 2016) was not located in a primary source in this research; the nearest verified statement was that bounced sessions had DOM-ready times 55% slower than non-bounced ones. Treat the 53% figure as unverified and old.
- No Akamai source was retrieved (the commonly cited Akamai figures on 100 ms delays and conversion are from 2017 and earlier); not verified here.
- No published critique or replication of the Google/SOASTA model was found, so "disputed" should be phrased as "old, model-based and e-commerce-specific" rather than "refuted".
- No study measures how load time affects recruiter or hiring-manager behaviour on portfolio sites specifically.

## 2. Mobile traffic, the contexts in which reviewers open links, and mobile UX practices

### Takeaway
There is no reliable data on what share of portfolio views by recruiters happen on phones, but mobile is about 60% of global web traffic and links shared through LinkedIn, email and chat frequently open in in-app browsers, so the site must work first time on a phone inside a webview and must produce a good link preview. Concrete targets: touch targets of about 1 cm physical (24x24 CSS px is the WCAG AA floor), never disable zoom, and ship a 1200x627 (1.91:1) Open Graph image under 5 MB.

### Cited Findings
- Worldwide platform share, October 2026: mobile about 59.9%, desktop about 38.5%, tablet about 1.6%. — [StatCounter](https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet)
- Social apps including LinkedIn route tapped links into their own embedded browser rather than the system browser, so universal links and app links often do not fire. — [Airbridge](https://www.airbridge.io/en/blog/deep-link-opened-in-social-app-browser-what-breaks); [Linkrunner](https://linkrunner.io/blog/universal-links-app-links-break-in-app-browsers) (both vendor blogs)
- A vendor post states LinkedIn's webview has an isolated cookie jar that shares nothing with the visitor's real browser, and lists magic-link sign-in, passkeys and OAuth/SSO as flows that tend to fail there. Vendor framing, not measured data. — [link.boo](https://link.boo/fix/linkedin)
- A March 2025 developer thread reports that trying to break out of LinkedIn's Android WebView into Chrome via an Intent works on some devices and causes infinite loading or a Play Store redirect on others. — [Auth0 community](https://community.auth0.com/t/how-to-launch-chrome-from-linkedin-webview-via-intent-without-infinite-loading/184605)
- General background on in-app browser problems. — [Frontend Masters: The Pitfalls of In-App Browsers](https://frontendmasters.com/blog/the-pitfalls-of-in-app-browsers/) (title surfaced in search; content not read in full)
- Touch targets: NN/g recommends at least 1 cm x 1 cm (0.4 in), measured physically because pixel values vary with density, based on Parhi, Karlson and Bederson (2006). Average fingertips are 1.6-2 cm wide and the thumb contact area about 2.5 cm (MIT Touch Lab). About 2 mm between targets is the commonly cited minimum, but spacing does not fix targets that are too small. — [NN/g: Touch Targets on Touchscreens](https://www.nngroup.com/articles/touch-target-size/)
- WCAG 2.2 SC 2.5.8 Target Size (Minimum), Level AA: pointer targets at least 24 x 24 CSS pixels, with exceptions; target size was previously AAA only. — [WebAIM WCAG 2.2 summary](https://webaim.org/standards/wcag/wcag22); [W3C: What's New in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- 19% of mobile sites still restrict zooming (13% disable scaling, 17% set maximum-scale=1). — [Web Almanac 2025, Accessibility](https://almanac.httparchive.org/en/2025/accessibility)
- LinkedIn link previews: minimum image 1200 x 627 px, recommended ratio 1.91:1, maximum 5 MB. This is the only firm platform requirement found. — [LinkedIn Help: Make your website shareable on LinkedIn](https://www.linkedin.com/help/linkedin/answer/46687)
- 1200 x 630 is a widely used default, not something the Open Graph protocol requires. Including `og:image:width` and `og:image:height` lets platforms lay out the card before the image loads. — [DEV: Open Graph image sizes](https://dev.to/grabbit/open-graph-image-sizes-and-dimensions-the-complete-2026-guide-1k16)
- Slack reads standard OG tags; one guide says it shows images at about 360x200 in chat, does not follow image redirects, cannot read pages behind a login, and rejects images over 5 MB. Secondary source; not confirmed against Slack's documentation. — [Nuxt SEO: Slack link previews](https://nuxtseo.com/learn/mastering-meta/slack)
- Practitioner framing: "Your link preview is your first impression; most developers ignore it." — [DEV Community](https://dev.to/alphashark/your-link-preview-is-your-first-impression-most-developers-ignore-it-4en5)

### Inferences
- The typical mobile path is: recruiter or hiring manager sees the link in a LinkedIn message, an email or a Slack thread, sees the unfurled preview card first, then taps into an in-app webview on cellular or office Wi-Fi. The preview card (title, description, image) is therefore the real first impression, ahead of the page itself.
- Design for the webview case: no dependence on login state, cookies, service workers, pop-ups, `target=_blank` chains or "open in app" deep links for the core content; avoid `100vh` hero layouts that break under webview toolbars (use `dvh`/`svh`); test by sending the link to yourself in LinkedIn, Slack, Gmail and iMessage on both iOS and Android.
- Responsive typography checklist (general practice, not from a single cited source): body text at 16 px or larger, fluid sizing with `clamp()`, line length about 45-75 characters, no horizontal scroll at 320 px width, and text that survives 200% zoom (WCAG 1.4.4) and reflow at 320 CSS px (WCAG 1.4.10).
- For a developer who claims mobile skills, a portfolio that is awkward on a phone contradicts the claim directly.
- Check previews with LinkedIn Post Inspector and equivalent debuggers after each deploy; platforms cache previews, so a broken first share can persist.

### Gaps
- No data was found on what proportion of recruiter or hiring-manager portfolio views happen on mobile, nor any LinkedIn figure for in-app link opens. Available recruiting statistics cover candidates applying on phones, and several come from vendors without primary sources.
- No authoritative, current list of in-app browser quirks for LinkedIn, Slack, Gmail or Outlook mobile was found; Slack mobile webview behaviour specifically is unconfirmed.
- No Baymard source was retrieved; Baymard's mobile research is e-commerce checkout-focused and was not checked.

## 3. Accessibility standards and why accessibility is a competence signal

### Takeaway
WCAG 2.2 Level AA (W3C Recommendation, 5 October 2023) is the working standard, and the failures that dominate the web are basic ones a developer can avoid in an afternoon: 95.9% of the top million home pages have detectable failures, and 83.9% have low-contrast text. Because the bar is so low and the checks are public and automatable, a portfolio with zero automated errors, visible focus and working keyboard navigation is a cheap, verifiable differentiator.

### Cited Findings
- WCAG 2.2 became a W3C Recommendation on 5 October 2023 and added nine success criteria. New at Level AA: 2.4.11 Focus Not Obscured (Minimum), 2.5.7 Dragging Movements, 2.5.8 Target Size (Minimum, 24x24 CSS px), 3.3.8 Accessible Authentication (Minimum). New at Level A: 3.2.6 Consistent Help, 3.3.7 Redundant Entry. 2.4.12 Focus Not Obscured (Enhanced) and 2.4.13 Focus Appearance are AAA. 4.1.1 Parsing was removed as obsolete. — [W3C: What's New in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/); [WebAIM WCAG 2.2](https://webaim.org/standards/wcag/wcag22); [CMU summary](https://cmu.edu/computing/dao/news/2023/nov/wcag-2.2.html)
- WebAIM Million 2026 (February 2026 analysis of 1,000,000 home pages): 95.9% had detected WCAG 2 failures (94.8% in 2025); 56.1 errors per page on average (51 in 2025, +10.1%). — [WebAIM Million](https://webaim.org/projects/million/)
- The six most common failures: low-contrast text 83.9% of pages (79.1% in 2025; 34 instances per page on average), missing image alt text 53.1%, missing form labels 51%, empty links 46.3%, empty buttons 30.6%, missing document language 13.5%. — [WebAIM Million](https://webaim.org/projects/million/)
- Complexity and ARIA: average 1,437 elements per home page (+14.3%); pages using ARIA averaged 59.1 errors versus 42 for pages without it. — [WebAIM Million](https://webaim.org/projects/million/)
- Errors by technology (correlation, not causation): Astro sites averaged 9.0 errors (84% below average), Next.js 40.9 (-27.1%), React 43.5 (-22.5%), Squarespace 33.0, Wix 33.3, WordPress 52.8, Vue.js 64.6 (+15.1%), AngularJS 76.6 (+36.4%). — [WebAIM Million](https://webaim.org/projects/million/)
- Web Almanac 2025: only about 30-31% of mobile sites meet minimum colour contrast; 67% of sites explicitly remove default focus outlines (up 14% from 2024) while only about 24% use `:focus-visible`; about 24% of pages have a detectable skip link; about 86% have a valid `lang` attribute; about 50.5% of mobile pages use `prefers-reduced-motion`; about 13% use `prefers-color-scheme`; median Lighthouse accessibility score just over 85. — [Web Almanac 2025, Accessibility](https://almanac.httparchive.org/en/2025/accessibility)
- Motion: wrap transitions and animations in `@media (prefers-reduced-motion: no-preference)` so they do not run for users who asked for reduced motion; for JavaScript-driven motion check `window.matchMedia('(prefers-reduced-motion: reduce)')`; motion that runs longer than five seconds needs a way to pause, stop or hide it (WCAG 2.2.2). — [web.dev Learn Accessibility: Animation and motion](https://web.dev/learn/accessibility/motion)
- WCAG 2.3.3 Animation from Interactions is Level AAA (not AA); technique C39 (the `prefers-reduced-motion` query) is a listed sufficient technique. — [W3C Understanding SC 2.3.3](https://w3.org/WAI/WCAG21/Understanding/animation-from-interactions)

### Inferences
- Checklist a portfolio should pass (AA): text contrast 4.5:1 (3:1 for large text and for UI components and focus indicators); visible focus on every interactive element, never `outline: none` without a replacement; focus not hidden behind sticky headers (2.4.11); full keyboard operability in a logical order with a skip link; one `h1` and a sensible heading outline; landmarks (`header`, `nav`, `main`, `footer`); real `<a>` and `<button>` elements rather than clickable `div`s; `lang` set; alt text on every meaningful image and empty alt on decorative ones; labels on any contact form; 24x24 px minimum targets; zoom not disabled; content reflows at 320 px; reduced-motion respected; captions or a text description for demo videos.
- Why it reads as competence: (a) the common failures are elementary HTML, so their absence shows care with fundamentals; (b) results are objectively checkable by any reviewer in seconds with Lighthouse, axe or WAVE, unlike most claims on a CV; (c) the ARIA data (more ARIA correlates with more errors) means restraint with semantic HTML is the expert move, and it shows; (d) accessibility is a legal requirement for many employers' products (the European Accessibility Act has been enforceable since June 2025), so demonstrated habit has direct commercial value.
- Automated tools catch only a subset of WCAG issues, so "zero automated errors" is a floor. A short manual pass (keyboard only, screen reader on the home page and one case study, 200% zoom, reduced motion on) is what separates real from cosmetic compliance.
- The WebAIM technology table suggests static-first tooling (Astro) correlates with far fewer errors, plausibly because less client-side widgetry is shipped; it is a correlation in the top million sites, not proof the framework causes accessibility.

### Gaps
- No survey or study was found that quantifies whether hiring managers check accessibility on candidate portfolios or how they weigh it; the competence-signal argument is reasoned, not measured.
- The Web Almanac tap-target audit pass rate was not in the portion of the chapter read.
- European Accessibility Act date (June 2025) is from general knowledge and one search-result headline, not a fetched primary source.

## 4. Visual design: typography, colour, whitespace, dark mode, restraint versus spectacle, animation, personality

### Takeaway
The evidence favours restraint: visual judgments form in about 50 ms and favour simple, familiar layouts, NN/g testing finds scrolljacking damages control and task success especially for task-oriented users, and reviewers have seconds not minutes. Showy 3D/WebGL portfolios do get attention and can go viral, but practitioners criticise them for slow loads, mobile struggles and inefficient information delivery; the common compromise is a fast, readable base with personality added as an optional layer.

### Cited Findings
- First impressions: Lindgaard et al. (2006) found visual appeal of a web page can be assessed within 50 ms, and those ratings matched ratings after longer viewing. Study is 20 years old. — [Behaviour & Information Technology](https://tandfonline.com/doi/abs/10.1080/01449290500330448); [Nature news coverage](https://www.nature.com/news/2006/060109/full/news060109-13.html)
- Google research follow-up (2012): users prefer designs that are visually simple and familiar (low visual complexity, high prototypicality). — [Google Research blog](https://research.google/blog/users-love-simple-and-familiar-designs-why-websites-need-to-make-a-great-first-impression/)
- Scrolljacking: NN/g usability testing found sites with scrolljacking show "significant threats to user control and freedom, discoverability, attention, efficiency, and task success". Task-oriented users tolerated it less than explorers; the worst cases combined altered scroll speed with text that had to be read; it was best tolerated when it progressively revealed relevant information and required few scroll actions. — [NN/g: Scrolljacking 101](https://www.nngroup.com/articles/scrolljacking-101/)
- Reviewer time: "Hiring managers spend seconds, not minutes, on initial portfolio reviews. Make those seconds count with strong project work, not flashy animations." Practitioner advice, no data behind it. — [MentorCruise](https://mentorcruise.com/blog/how-to-build-a-portfolio-that-gets-hiring-managers-to-care/)
- Josh Comeau (has hired at several companies; advice aimed at junior, mostly front-end developers targeting US/Canadian employers): show 2 to 5 projects, because a portfolio "isn't supposed to be an index of everything you've ever created, it should be a highlight reel"; most developers follow the same template, which is "not optimized for appealing to prospective employers"; act as a tour guide through "a deep under-the-hood exploration of your projects"; write "compelling, personal, memorable copy"; the book covers getting "a professional design, without hiring a designer". — [Josh W. Comeau: Building an Effective Dev Portfolio](https://joshwcomeau.com/effective-portfolio/)
- Pro-spectacle view: Hacker News discussion of a portfolio in which you drive a 3D car argued the unusual interface is precisely what makes it memorable and periodically viral. Counter-view from the same discussion: impressive but nothing new among a decade of three.js demos, and "information delivery is inefficient". — [HN thread mirror](https://hn-a7xu6ee6i-svelte.vercel.app/item/46206531); [GeekNews summary of the same thread](https://news.hada.io/topic?id=24963)
- Performance cost of 3D: practitioners note a 3D canvas can make a mid-range phone struggle; some builders ship a non-WebGL fallback and explicitly aim to keep Core Web Vitals intact. — [Hashnode forum](https://hashnode.com/forums/thread/what-is-3d-performance-on-the-web); [three.js forum example](https://discourse.threejs.org/t/interactive-developer-portfolio-using-three-js/94305)
- three.js community thread asking whether visual/portfolio WebGL work still signals skill now that AI can generate it; replies say the value lies where "real-world complexity, state, performance, edge cases, integrations" appear. — [three.js forum](https://discourse.threejs.org/t/is-ai-taking-over-the-visual-portfolio-side-of-three-js-what-domains-still-need-real-3d-engineering/91159)
- Role dependence: one hiring-manager commenter says that for generalist web engineers "we didn't care about the portfolio", language knowledge mattered more, and much portfolio advice comes from people who got hired rather than from managers; another notes that front-end or UI roles at agencies weigh visual demonstration more. Anecdotal comments. — [dev.to comment](https://dev.to/brian_curricular/comment/2cei3); [dev.to comment](https://dev.to/nicolasomar/comment/18jaf)
- Peer feedback in review threads: animations are often praised ("clean and nice animations") but also blamed when "content loads too slow if I scroll fast"; reviewers ask for evidence of ability to be moved higher on the page. — [dev.to portfolio advice thread](https://dev.to/aspittel/portfolio-advice-thread-56g9)
- Dark mode adoption baseline: only about 13% of sites use `prefers-color-scheme`. — [Web Almanac 2025, Accessibility](https://almanac.httparchive.org/en/2025/accessibility)

### Inferences
- Practical design rules consistent with the findings (synthesis, not from one source): one or two typefaces; a clear type scale; generous line height (about 1.5 for body); a single accent colour on a neutral palette; whitespace doing the grouping; name, role and what you build visible without scrolling; projects reachable in one tap.
- Dark mode: honour `prefers-color-scheme` and offer a toggle that persists; check contrast in both themes (dark themes often fail on muted grey text); avoid a flash of the wrong theme on load. Supporting it well is a small, visible craft signal since few sites do.
- Animation guideline: motion should explain a state change, last roughly 150-300 ms, animate only `transform` and `opacity`, never block reading or scrolling, never hijack scroll, and collapse to none or a fade under `prefers-reduced-motion`. Scroll-triggered fade-ins that hide content until JavaScript runs harm both LCP and fast-scrolling readers.
- Personality versus template: Comeau's point that the common template is not tuned for employers, combined with the simple-and-familiar research, suggests the layout should be conventional while the personality comes from copy, project choice, one distinctive visual idea and small details, not from novel navigation.
- If the role targeted is creative-front-end or WebGL, spectacle is the work sample and is justified; in that case progressive enhancement (static content first, 3D lazy-loaded, low-power and reduced-motion fallback) preserves the baseline for everyone else. For a general web and mobile developer, spectacle carries more risk than reward.

### Gaps
- The contents of Comeau's book chapters on design, animation and common mistakes were not read (only the landing page); specifics there are unverified.
- No Brad Frost, Smashing Magazine or CSS-Tricks article was retrieved in this research, so those suggested sources are not represented.
- No direct Hacker News critique thread of the "just show me the projects" kind was located; the pro/anti-spectacle evidence comes from one HN thread about a 3D portfolio and forum posts.
- No controlled evidence exists on whether dark mode, particular typefaces or animation affect hiring outcomes.

## 5. Showing mobile work on a website

### Takeaway
A live store listing is the most durable proof of shipped mobile work; TestFlight links expire with their builds after 90 days, so they suit active betas, not a portfolio. Little authoritative guidance exists on presentation, so the recommendations below are mostly reasoned from platform constraints.

### Cited Findings
- TestFlight: up to 10,000 external testers per app; public links can be created per external group with a tester cap between 1 and 10,000; a build becomes unavailable to testers after 90 days. — [Apple: TestFlight](https://developer.apple.com/testflight/); [App Store Connect Help: TestFlight overview](https://developer.apple.com/help/app-store-connect/test-a-beta-version/overview-of-testflight/)
- Chrome's PWA install criteria: served over HTTPS; a manifest with `name` or `short_name`, 192 px and 512 px icons, `start_url`, a `display` of fullscreen/standalone/minimal-ui/window-controls-overlay, and `prefer_related_applications` not true; plus user engagement (at least one tap and 30 seconds on the page). The current page does not list a service worker as a requirement. — [web.dev: What does it take to be installable?](https://web.dev/articles/install-criteria)
- Reviewers will not build a project to understand it: "A hiring manager is not going to clone your repo, install dependencies, and reverse-engineer your code to figure out what it does. If the README does not explain the project in sixty seconds, they close the tab." Practitioner opinion. — [DEV Community](https://dev.to/kislay/how-developers-can-show-real-work-1ajo)

### Inferences
- Order of persuasiveness for a mobile project: (1) App Store / Google Play link with official badge, since it proves the app passed review and is maintained; (2) a 15-45 second screen recording of the core flow, because a reviewer on a desktop or in a webview cannot install an app on the spot; (3) annotated screenshots in device frames; (4) source link and a short case study covering the stack (native, React Native, Flutter, Expo), offline, push, performance and release process; (5) a TestFlight or Play internal-testing link only if kept fresh.
- Screen recordings should be `<video>` elements (MP4/H.264 plus optionally WebM/AV1), muted, `playsinline`, with a poster image, `preload="none"` or lazy loading, and no autoplay under reduced motion. Animated GIFs of the same content are typically many times larger and work against the performance budget in section 1.
- Device mockups add context but cost bytes; prefer a CSS or SVG frame around a real screenshot over a large rendered 3D mockup image, and always size images to prevent layout shift.
- Interactive demos: an Expo Snack or embedded web build is useful only if lazy-loaded on click, since third-party embeds are heavy and may fail inside in-app browsers.
- For a "web and mobile" developer, making the portfolio itself an installable PWA (manifest, icons, offline page) is a small live demonstration of mobile-web skill, with the caveat that iOS installation is a manual "Add to Home Screen" step.
- If an app has been removed from the stores or was built for a client under NDA, a recording plus a written case study is the fallback; say plainly why there is no link.

### Gaps
- No source was found on how reviewers actually respond to store links versus recordings versus TestFlight links; this section is mostly inference.
- iOS Safari installability behaviour and Google Play testing-track limits were not verified against primary documentation.
- The last-updated date of the web.dev install-criteria page was not visible, so the "no service worker required" point should be rechecked before publication.

## 6. SEO and discoverability for a personal site

### Takeaway
The realistic goal is to own the search results for your own name: a custom domain, a crawlable home page with your name in the title and `h1`, `WebSite` structured data for the site name, and `ProfilePage`/`Person` structured data linking your other profiles. Analytics, if used, should be a cookieless script of a few kilobytes rather than Google Analytics.

### Cited Findings
- Site name in Google results is generated automatically from the home page and references elsewhere; you cannot set it, but `WebSite` structured data on the home page "is most important, if you want to specify a preference". Required properties are `name` and `url`; `alternateName` lists fallbacks. Google also considers `og:site_name`, `<title>` and headings. One name per domain or subdomain; not supported for subdirectories; the home page must be crawlable. — [Google Search Central: Site names](https://developers.google.com/search/docs/appearance/site-names)
- `ProfilePage` structured data is intended for pages where a creator (person or organisation) shares first-hand perspectives; it requires a `mainEntity` of type `Person` or `Organization` whose `name` is the main identifier, with optional `alternateName` (for example a handle). Validate with the Rich Results Test and URL Inspection. — [Google Search Central: Profile page structured data](https://developers.google.com/search/docs/appearance/structured-data/profile-page)
- Site-name rules imply a subdirectory site (for example `username.github.io/portfolio` or a page on a shared platform) cannot have its own site name in results, whereas a domain or subdomain can. — [Google Search Central: Site names](https://developers.google.com/search/docs/appearance/site-names)
- Privacy-friendly analytics script sizes (figures vary by source and date): Plausible roughly 1-2 KB transferred, Fathom roughly 2.5-3 KB, GoatCounter about 2.3 KB (2020 figure), versus about 17.5 KB compressed / 45-46 KB uncompressed for the older Google Analytics script. Plausible states no cookie banner is required. — [Plausible](https://plausible.io/lightweight-web-analytics); [Nuxt Scripts comparison](https://scripts.nuxt.com/learn/privacy-first-analytics-compared); [LWN on GoatCounter (2020)](https://lwn.net/Articles/822568)
- Third-party claim, unverified: cookie-based analytics lose 40-60% of traffic data to "Reject All" clicks. — [Nuxt Scripts comparison](https://scripts.nuxt.com/learn/privacy-first-analytics-compared)
- Personal sites are used by recruiters as a place to find links to projects and as a demonstration of front-end engineering. — [Holloway Guide to Technical Recruiting and Hiring](https://holloway.com/g/technical-recruiting-hiring/sections/linkedin-github-and-personal-websites)

### Inferences
- Minimum discoverability checklist: custom domain containing your name; HTTPS; unique `<title>` ("Name - role") and meta description per page; canonical URLs; `lang`; Open Graph and Twitter card tags (section 2); JSON-LD `WebSite` on the home page and `ProfilePage` with `Person` (`name`, `jobTitle`, `url`, `image`, `sameAs` pointing to GitHub, LinkedIn and store developer pages) on the home or about page; `sitemap.xml` and a permissive `robots.txt`; verification in Google Search Console and Bing Webmaster Tools; the same URL placed on LinkedIn, GitHub, CV and email signature so the profiles reinforce one another.
- A name search is a navigational query with little competition unless the name is common. For a common name, add distinguishing terms (city, speciality) to the title and description and rely on `sameAs` links to disambiguate.
- Content must be in the server-rendered HTML. A client-rendered single-page app with an empty initial document risks poor indexing and broken link previews, since most preview crawlers do not run JavaScript.
- Analytics on a personal site mainly answers "did anyone look after I applied, and at what": a cookieless tool gives that without a consent banner, which would otherwise be the first thing a reviewer sees.
- Bilingual sites (relevant for a Canadian developer) should use separate URLs per language with `hreflang` annotations rather than client-side switching.

### Gaps
- No Google source states that `Person` markup produces a knowledge panel or any ranking benefit for an individual; treat structured data as disambiguation and eligibility, not a guarantee.
- Google's SEO Starter Guide and sitemap documentation were not fetched; the sitemap and Search Console points are standard practice stated without a cited source.
- No data was found on how often reviewers search a candidate's name versus clicking the link supplied.
- How AI search assistants treat personal sites (and conventions such as `llms.txt`) was not researched.

## 7. Tech stack choices, over-engineering, and whether the site's own code is inspected

### Takeaway
For a mostly static portfolio, practitioner consensus (anecdotal, largely first-person migration posts) favours static generation with little or no client JavaScript, with Astro the most frequently recommended and a heavy SPA runtime the most frequently criticised. Reviewers who look at code skim rather than audit, reading READMEs and looking for readability, tests and documentation, but for a web developer the deployed site is itself inspectable evidence.

### Cited Findings
- Astro pages ship no client JavaScript unless a component opts in ("0 KB" outside explicit islands); one comparison puts the Next.js baseline at about 90-130 KB of framework JavaScript. Single comparison article, not an independent benchmark. — [LogRocket: Astro vs Next.js](https://blog.logrocket.com/astro-vs-next-js-ssg-vs-react/)
- Recurring "over-engineered" argument in migration posts: shipping a React runtime for pages that only display text; one author found a Next.js page, even as a Server Component, still booted a small React runtime for link prefetching and layout boundaries. — [alexcloudstar.com](https://alexcloudstar.com/blog/moved-portfolio-from-nextjs-to-astro/); [DEV: Astro and islands architecture](https://dev.to/uaslimcreate/astro-and-islands-architecture-why-your-portfolio-doesnt-need-react-for-everything-l5j); [DEV: Why I ditched Next.js](https://dev.to/waseemrajashaik/why-i-ditched-nextjs-and-rebuilt-my-site-with-astro-2moh)
- Counterpoints: Next.js remains the better fit when you want a full React app, complex routing, shared client state or full-stack patterns (Vercel's comparison, not neutral); migrating a working Next.js portfolio may not be worth the gain; and "a mediocre portfolio on the wrong framework beats a perfect portfolio that never launches". — [Vercel: Astro vs Next.js](https://vercel.com/i/astro-vs-next-js); [umxir.com comparison](https://umxir-com.pages.dev/blog/astro-vs-nextjs-portfolio)
- Accessibility correlation by stack: Astro sites average 9.0 detected errors versus 40.9 for Next.js and 56.1 overall. — [WebAIM Million 2026](https://webaim.org/projects/million/)
- How code gets looked at: hiring managers have little time per candidate, often skim the README to find the interesting parts, and are unlikely to dissect code for efficiency but read it to gauge what the candidate knows. — [HackerNoon: FAQs for a software engineering hiring manager, part 3](https://hackernoon.com/faqs-for-a-software-engineering-hiring-manager-part-3-of-5-portfolios-and-githubs)
- Quality signals cited by employers: readable code, test cases, quality of commits and documentation; one said a project with tests and readable code could replace a take-home assignment. — [Built In: what Boston tech employers look for on GitHub](https://builtin.com/articles/heres-what-5-boston-tech-employers-really-look-your-github-profile); [Underdog.io](https://underdog.io/blog/what-hiring-managers-look-for-on-github)
- Sceptical view: GitHub activity is a weak hiring signal and many reviewers do not look. — [Underdog.io: Why GitHub won't help you with hiring](https://underdog.io/blog/why-github-wont-help-you-with-hiring)
- Several hiring managers said a strong personal site had contributed to a hiring decision. — [The Muse](https://www.themuse.com/advice/can-a-personal-website-help-your-job-search-what-6-hiring-managers-really-think)

### Inferences
- Choose the stack by what the site does: text, images and a few videos call for static HTML from Astro, Eleventy, Hugo or statically exported Next.js, hosted on a CDN-backed static host. A framework the developer wants to showcase can power a clearly labelled demo or island without being the runtime for every page.
- Over-engineering reads two ways: a database, auth and a client-side router for five pages suggests poor judgment about proportionality; a small, fast, well-structured static site with a clean repository suggests the opposite. Proportionality is itself the signal.
- Assume a technical reviewer may open DevTools: they will see bundle size, the network waterfall, console errors, the Lighthouse panel, the HTML semantics and, if the repository is public, commit history and README. A public repo with a clear README, a CI badge and no console errors costs little and removes easy objections.
- The stack choice matters less than the outputs measured in sections 1-3; any framework that produces fast, accessible, server-rendered HTML is defensible.

### Gaps
- No source was found documenting how often engineers "view source" or run Lighthouse on a candidate's portfolio; the claim that the site's code gets inspected is supported only by general statements about skimming GitHub repositories.
- No comparative data on hosting providers (free tiers, cold starts, bandwidth limits) was researched.
- Framework bundle figures are from one article and change with each release; measure the actual build.
- A claim that a 2020 IEEE study found commit counts and stars explain only 11-17% of variation in code quality appeared via a secondary blog and could not be verified; it is not used above.

## 8. Maintenance and freshness

### Takeaway
No research was found that quantifies how staleness affects reviewer perception; the only hard maintenance facts found are platform expiry rules (TestFlight builds die after 90 days) and cached link previews. Maintenance guidance is therefore practical inference.

### Cited Findings
- TestFlight builds stop working for testers after 90 days, so any TestFlight link on a portfolio decays unless builds are re-uploaded. — [Apple: TestFlight](https://developer.apple.com/testflight/)
- Web standards that portfolios are judged against keep moving: INP replaced FID in March 2024 and WCAG 2.2 replaced 2.1 as the current Recommendation in October 2023, so a site tuned once and left alone drifts out of date. — [corewebvitals.io](https://corewebvitals.io/core-web-vitals); [W3C: What's New in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- The web-wide trend is toward heavier and less accessible pages year over year (errors per page +10.1%, elements per page +14.3% from 2025 to 2026), so regressions are the default without checks. — [WebAIM Million 2026](https://webaim.org/projects/million/)

### Inferences
- Freshness signals a reviewer can see: a current role or availability line, a dated "last updated" or "now" section, a footer year generated at build time, recent project dates, and store listings showing a recent release. A copyright year two or three years old or a "currently learning" list of outdated technology quietly signals abandonment.
- Automate what decays: a link checker (for example lychee or linkinator) in CI and on a weekly schedule to catch dead demo URLs, expired TestFlight links, removed store listings and renamed repositories; Lighthouse CI or an equivalent budget check on each deploy; an axe or pa11y run; dependency update automation; domain and TLS auto-renewal; an uptime monitor.
- Hosted demos are the most fragile part of a portfolio (free tiers that sleep, expired databases, revoked API keys). Each project should degrade to a recording and screenshots so a dead demo never leaves an empty case study.
- Re-test link previews and the site inside in-app browsers after any change to meta tags or images, since platforms cache previews.
- A quarterly review (15-30 minutes: check links, update the current-status line, re-run audits, prune the weakest project) is a sensible cadence, consistent with Comeau's "highlight reel" of 2-5 projects.

### Gaps
- No study or survey was found on how stale content, old dates or broken links on a portfolio affect hiring decisions.
- No source was retrieved for specific link-checking or monitoring tools; the tools named are examples from general knowledge, not from cited research.
- Whether "last updated" dates influence search ranking for personal sites was not researched.
