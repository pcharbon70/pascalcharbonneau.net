# Content and information architecture of an effective developer portfolio website (as of 2026)

Reader note on evidence quality. Almost everything published on this topic is practitioner opinion; there is very little data. Sources are tagged:

- **[READ]** = page was opened and read in full for these notes.
- **[SNIPPET]** = only seen as a search-result summary; the page was not opened, so wording and the exact page a claim came from are not confirmed. Treat as leads, not citations to quote.
- **[VENDOR]** = publisher sells a related product or service (portfolio builder, course, hosting).

Pages that could not be retrieved: profy.dev original survey article (DNS failure), thenewstack.io "How AI changes developer portfolios" (HTTP 403). Josh Comeau's and Cassidy Williams' own sites were not opened. Josh Comeau's "Building an Effective Dev Portfolio" is an e-book; only its landing page is public, so its detailed advice is not captured here.

---

## 1. Which sections must a portfolio have, and in what order?

### Takeaway
The conventional skeleton is Intro/hero > (Skills) > Projects > About > Contact, with experienced developers adding an Experience timeline and Writing; no source offers evidence for one specific order, but all agree the first screen must say who you are and lead straight to the best work, because reviewers scan for seconds to a few minutes rather than read.

### Cited Findings
- A reviewer of 50 front-end portfolios found most used the same "Intro > Skills > Projects > Contact" structure with the same hamburger menu; he presents this as sameness to break from with small, non-disruptive variations, not as a model. (James Y Rauhut, 2016, hiring for a design studio) [READ] — [freeCodeCamp](https://www.freecodecamp.org/news/i-reviewed-fifty-portfolios-on-reddit-and-this-is-what-i-learned-e5d2b43150bc/)
- The same reviewer: reviewers scan rather than read and you cannot predict which section they will check, so every section must be polished (layout, proofreading, working links). [READ] — [freeCodeCamp](https://www.freecodecamp.org/news/i-reviewed-fifty-portfolios-on-reddit-and-this-is-what-i-learned-e5d2b43150bc/)
- NN/g (survey of 204 UX professionals involved in hiring): hiring managers rarely read a portfolio in full; make it scannable, break up text with visuals, clearly separate projects, and decide beforehand the top three takeaways a reader should remember. The audience is hiring managers, recruiters and peer practitioners at once. (Rachel Krause, 2019) [READ] — [NN/g](https://www.nngroup.com/articles/ux-design-portfolios/)
- Real-world order used by the most-cited exemplar, Brittany Chiang (senior frontend engineer), on a single page: name + role headline + one-line tagline + social links; About; Experience (dated entries with tech tags, then a link to the PDF resume); Projects (4 cards, then link to a full archive); Writing (4 posts); footer. Navigation is three in-page anchors: About, Experience, Projects. [READ] — [brittanychiang.com](https://brittanychiang.com/)
- Contrasting real-world order used by Lee Robinson (very senior, well known): name; two-paragraph bio containing a mailto link; "Notes" (ten topic pages); "Blogs" (eight posts, newest first). No projects section, no resume, no nav menu. [READ] — [leerob.com](https://leerob.com/)
- Josh Comeau frames the whole site as "a highlight reel", not "an index of everything you've ever created", and says the value of a portfolio is that you get to guide the employer through your work. His book's audience is people seeking a first or second front-end job at US/Canadian companies. [READ, landing page only] — [joshwcomeau.com](https://www.joshwcomeau.com/effective-portfolio/)
- A checklist from a self-described hiring manager who audited 50 portfolios: live demo per project, 2-3 sentences on the problem each solves, an About page explaining why you build, no dead links, mobile responsive, loads in under 3 seconds. (Anonymous author, account created 2026, no verifiable credentials, no methodology.) [READ] — [dev.to](https://dev.to/robobobboy/i-audited-50-developer-portfolios-heres-what-they-all-get-wrong-j84)
- Time-on-site figures quoted in the wild are inconsistent: "30-90 seconds", "seconds, not minutes", "approximately 3 minutes", and "30 seconds to reject" (the last is from UX design hiring). None was traced to a measured study. [SNIPPET] — seen in search results that included [Scrimba](https://scrimba.com/articles/how-to-build-a-web-developer-portfolio-that-gets-you-hired) [VENDOR], [soychristian guide](https://soychristian.pages.dev/contents/developer-portfolio-guide), [uxdesign.cc](https://uxdesign.cc/only-30-seconds-to-reject-your-portfolio-8cb14ac70674)

### Whether a portfolio site matters at all (sources disagree)
- Profy.dev contacted "300+ recruiters and React team leads" and reports 60+ responses. Finding as stated in the text: "The overwhelming majority of hiring managers look at your website", yet "you don't need a personal website to get a job"; the most common answer to whether lacking a site lowers a junior's chances was "It depends". The article's conclusion is to prioritise one or two full web apps on GitHub with detailed READMEs, plus a resume, over a portfolio site. (Johannes Kettmann, Aug 2021) [READ] [VENDOR: sells React courses] — [dev.to](https://dev.to/profydev/this-survey-among-60-hiring-managers-reveals-don-t-waste-your-time-on-a-react-portfolio-website-17ge)
- Figures of 93% (would look at a site if given one) and 51% (no lower chances without one) are attributed to this survey in search summaries. The article text I read contains no percentages (results are in chart images), so these two numbers are unconfirmed. [SNIPPET] — likely from [soychristian guide](https://soychristian.pages.dev/contents/developer-portfolio-guide) or the charts in [dev.to](https://dev.to/profydev/this-survey-among-60-hiring-managers-reveals-don-t-waste-your-time-on-a-react-portfolio-website-17ge)
- Same article: a portfolio site carries a risk a GitHub repo does not, because "unlike your personal projects on GitHub, a portfolio website is expected to look good"; a poor design can make a working site count against you. [READ] — [dev.to](https://dev.to/profydev/this-survey-among-60-hiring-managers-reveals-don-t-waste-your-time-on-a-react-portfolio-website-17ge)
- Forum-level opinion is split: one commenter says recruiters do not look at portfolio sites but hiring managers and interview panelists usually do; another says hiring managers lack time for it for most positions; another says they read personal sites and repos to prepare interview questions. [SNIPPET] — dev.to comment threads, e.g. [comment](https://dev.to/j3ffjessie/comment/2cfch), [comment](https://dev.to/brian_curricular/comment/2cei3); HN threads surfaced but their content was not visible: [HN 19413348](https://news.ycombinator.com/item?id=19413348), [HN 27907151](https://news.ycombinator.com/item?id=27907151)
- A "73% of hiring managers" statistic attributed to a 2024 Stack Overflow survey appears in one affiliate blog post and could not be verified; do not use. [SNIPPET] — [theinterviewguys](https://blog.theinterviewguys.com/?p=10630)

### Inferences
- A defensible default order for an experienced web/mobile developer in a job search: hero (role + value + one link to best work) > selected work/case studies > experience summary with resume link > about > writing > contact, with contact also reachable from the header or hero. This is a synthesis: Chiang puts About and Experience before Projects, which suits someone whose employers are the strongest proof; juniors with no employers should lead with projects.
- Because the audience is mixed (recruiter, hiring manager, future teammate), the home page should work at two depths: a scannable top layer and optional deep case studies for the engineer who clicks through.
- A dedicated Skills section is the weakest of the conventional sections; exemplars attach tech tags to each job or project instead (see section 6 on skill bars).

### Gaps
- No source provides tested evidence (analytics, A/B, eye tracking) for section order on developer portfolios.
- Josh Comeau's book content on structure is behind a paywall; only the landing page was read.
- No reliable, measured figure for how long reviewers spend on a developer portfolio.

---

## 2. How should projects be presented, and what does a good case study look like?

### Takeaway
Show few projects in depth rather than many in brief: ranges cited are 1-2, 2-5, 3-5 and 3-6. Each should state the problem, your role, the hard parts and trade-offs, and the outcome, with a live demo and, where possible, code.

### Cited Findings
**How many**
- 2 to 5 projects. "A portfolio site isn't supposed to be an index of everything you've ever created, it should be a highlight reel." (Josh Comeau; author says he has reviewed "a couple hundred" portfolios) [READ, landing page] — [joshwcomeau.com](https://www.joshwcomeau.com/effective-portfolio/)
- 3-5 case studies; "Quality over quantity is the best rule to follow"; show a range of skills. If short on time, one or two in-depth case studies that show a wide range of skills. Pick projects that match the jobs you want. (NN/g, UX context) [READ] — [NN/g](https://www.nngroup.com/articles/ux-design-portfolios/)
- "One or two real projects, not ten toy ones." [READ] — [dev.to](https://dev.to/robobobboy/i-audited-50-developer-portfolios-heres-what-they-all-get-wrong-j84)
- One or two full web apps (with state, API data, forms) prove production skill better than a static site. [READ] [VENDOR] — [dev.to / Profy](https://dev.to/profydev/this-survey-among-60-hiring-managers-reveals-don-t-waste-your-time-on-a-react-portfolio-website-17ge)
- 3-6 projects, as one of the shared traits of the best portfolios along with clear storytelling and fast load times. [SNIPPET] — a 2026 roundup, probably [devplaybook.cc](https://devplaybook.cc/blog/best-developer-portfolio-examples-2025) or [dev.to roundup](https://dev.to/_d7eb1c1703182e3ce1782/best-developer-portfolio-examples-2026-2d8m)
- In practice, Brittany Chiang shows 4 featured projects and pushes everything else to a separate "/archive" page. [READ] — [brittanychiang.com](https://brittanychiang.com/)

**What each project entry should carry**
- Live demo: "A GitHub link is not enough"; "If there's no live link, most reviewers bounce"; "Deploy everything." [READ] — [dev.to](https://dev.to/robobobboy/i-audited-50-developer-portfolios-heres-what-they-all-get-wrong-j84)
- Code: reviewers ask "where's the code?"; they inspect it and check commit history. If the work is proprietary, give a live site instead. [READ] — [freeCodeCamp](https://www.freecodecamp.org/news/i-reviewed-fifty-portfolios-on-reddit-and-this-is-what-i-learned-e5d2b43150bc/)
- Your individual role: state it clearly for group projects and do not exaggerate it; repositories are used as evidence. [READ] — [freeCodeCamp](https://www.freecodecamp.org/news/i-reviewed-fifty-portfolios-on-reddit-and-this-is-what-i-learned-e5d2b43150bc/)
- The hard parts: "The interesting part of a project is always the tradeoffs and the problems you solved." Under-explaining these is listed as one of four main mistakes. [READ] — [dev.to](https://dev.to/robobobboy/i-audited-50-developer-portfolios-heres-what-they-all-get-wrong-j84)
- README with a detailed description and screenshots of the project in action; "almost no-one does this, it only takes a few hours extra." (Simon Willison, 2021) [READ] — [simonwillison.net](https://simonwillison.net/2021/Jul/17/standing-out/)
- Interviewers use projects to ask about technical decisions, thought process and what you would change in hindsight, so the write-up should set those conversations up. [READ] — [dev.to / Profy](https://dev.to/profydev/this-survey-among-60-hiring-managers-reveals-don-t-waste-your-time-on-a-react-portfolio-website-17ge)
- Real artifacts beat invented metrics: a link to a GitHub issue, pull request or closed bug report is described as worth more than any percentage you can make up. (Written for QA/test engineers.) [SNIPPET] — [dev.to](https://dev.to/qawalah/3-portfolio-mistakes-hiring-managers-spot-instantly-32ma)
- Exemplar card format (Chiang): title link, short description, image, tech tags, and where available a hard adoption number ("100k+ Installs" badge linking to the marketplace; 6k+ stars, 3k+ forks). [READ] — [brittanychiang.com](https://brittanychiang.com/)

**Case study structure**
- NN/g's seven elements: (1) the problem or hypothesis; (2) your role and how you collaborated; (3) how you arrived at the solution; (4) how the solution addressed the problem; (5) challenges, including concepts you did not pursue; (6) impact on users and the business; (7) what you learned. [READ] — [NN/g](https://www.nngroup.com/articles/ux-design-portfolios/)
- NN/g hiring-manager quotes: "Show me how you started with an opportunity and produced real value for a user and the organization." / "Don't just show me the finished product." Also: "the final screenshots only tell part of the story." [READ] — [NN/g](https://www.nngroup.com/articles/ux-design-portfolios/)
- Use one consistent template so all case studies look cohesive. [READ] — [NN/g](https://www.nngroup.com/articles/ux-design-portfolios/)
- Developer-specific version: problem, what was built, lessons learned, plus specific outcomes. [READ] — [dev.to](https://dev.to/robobobboy/i-audited-50-developer-portfolios-heres-what-they-all-get-wrong-j84)
- Josh Comeau's book describes a "tour guide" approach: explain how the project works under the hood. Details not public. [READ, landing page] — [joshwcomeau.com](https://www.joshwcomeau.com/effective-portfolio/)

**Tailoring**
- Build the portfolio around the target role; showing WordPress themes to a studio hiring front-end developers weakened the case. Side projects should use the technologies of the job you want. Keep separate portfolios for job applications and for freelance clients. [READ] — [freeCodeCamp](https://www.freecodecamp.org/news/i-reviewed-fifty-portfolios-on-reddit-and-this-is-what-i-learned-e5d2b43150bc/)

### Junior versus experienced
- Most detailed sources target juniors: Comeau (first or second job), Profy (developer without experience), Rauhut (entry-level applicants). For them the advice is personal projects that are real apps, deployed, with code visible. [READ] — [joshwcomeau.com](https://www.joshwcomeau.com/effective-portfolio/); [dev.to / Profy](https://dev.to/profydev/this-survey-among-60-hiring-managers-reveals-don-t-waste-your-time-on-a-react-portfolio-website-17ge)
- Two team leads quoted by Profy say what a junior's site shows is character, creativity and dedication, signalling fit and willingness to keep learning. [READ] — [dev.to / Profy](https://dev.to/profydev/this-survey-among-60-hiring-managers-reveals-don-t-waste-your-time-on-a-react-portfolio-website-17ge)
- Experienced exemplars lead with employment history and tech tags per role, and treat side projects as supporting evidence with adoption numbers. [READ] — [brittanychiang.com](https://brittanychiang.com/)

### Inferences
- A developer case study maps onto NN/g's seven elements as: context and problem; role and team; constraints; approach and alternatives rejected (trade-offs); result with a number or a linked artifact; what you would do differently. "Concepts you didn't pursue" is the UX equivalent of engineering trade-offs.
- The range disagreement (1-2 versus 3-6) is mostly about depth: sources that want deep case studies say 1-3, sources thinking of cards say 3-6. A workable resolution is 2-4 featured items with case studies plus an optional archive page, as Chiang does.
- "Live demo is mandatory" and "code must be visible" are junior-oriented rules; neither is achievable for most professional work, which is why section 3 matters for experienced developers.

### Gaps
- No source specifies ideal case-study length for developers, or evidence on screenshots versus video.
- No source read here addresses mobile app projects specifically (store links, device recordings, TestFlight).
- The New Stack's piece on how AI changes portfolios could not be retrieved, so there is no sourced finding here on how AI-assisted coding has changed what reviewers want to see in 2026.

---

## 3. How should an experienced developer present proprietary or NDA work?

### Takeaway
Write it as an anonymised case study centred on your own decisions: generic client description, vendor-neutral architecture, constraints and trade-offs, and relative metrics; label it clearly as client or employer work so the missing repo is understood. The guidance is thin and comes mainly from one vendor blog and from UX practice, not from legal sources.

### Cited Findings
- NN/g's three techniques: show process artifacts (sketches, workshop photos, greyscale wireframes) instead of finished company-specific screens; redact or blur identifying details, with extra care for financial or medical data; or recreate the work generically with different branding and copy, which is time-consuming. [READ] — [NN/g](https://www.nngroup.com/articles/ux-design-portfolios/)
- If work is proprietary, a link to the live production site substitutes for code. [READ] — [freeCodeCamp](https://www.freecodecamp.org/news/i-reviewed-fifty-portfolios-on-reddit-and-this-is-what-i-learned-e5d2b43150bc/)
- SlateGit (July 2026): an NDA typically covers source code, business intelligence (client names, internal metrics, roadmaps) and security details (hostnames, credential schemes); industry-standard patterns, architecture choices and trade-offs remain describable. This is the vendor's generalisation, not legal advice. [READ] [VENDOR: sells portfolio and GitHub profile services] — [SlateGit](https://slategit.com/blog/developer-portfolio-confidential-work-nda)
- SlateGit's "scope sketch": (1) replace client and product names with a generic industry description, e.g. "Designed a high-frequency, low-latency market data ingestion pipeline for an institutional financial services firm"; (2) diagram the system with vendor-neutral components; (3) document constraints and trade-offs such as latency, data volume, consistency versus availability. [READ] [VENDOR] — [SlateGit](https://slategit.com/blog/developer-portfolio-confidential-work-nda)
- Describe the employer by scale and sector ("a mid-sized healthcare SaaS provider"). Quantify with percentages, throughput or resource use, not revenue. [READ] [VENDOR] — [SlateGit](https://slategit.com/blog/developer-portfolio-confidential-work-nda)
- Clean-room recreation when public code is needed: identify the core pattern, write a small original implementation, and state in the README that it reimplements a pattern used professionally and copies no employer code. [READ] [VENDOR] — [SlateGit](https://slategit.com/blog/developer-portfolio-confidential-work-nda)
- SlateGit advises against UI screenshots even with logos blurred, preferring architecture diagrams, and says password-protecting a page does not replace abstraction. [READ] [VENDOR] — [SlateGit](https://slategit.com/blog/developer-portfolio-confidential-work-nda); this conflicts with NN/g, which accepts redaction and blurring — [NN/g](https://www.nngroup.com/articles/ux-design-portfolios/)
- Label entries by type, e.g. "Client Engagement (NDA)" versus "Personal Project (Open Source)", so reviewers know why there is no repository link. [SNIPPET] [VENDOR] — [SlateGit](https://slategit.com/blog/freelance-contractor-portfolio-client-work-showcase)
- Suggested interview line: "I cannot share the specific client name or the exact proprietary algorithm due to active NDA commitments", followed by an offer to walk through patterns, trade-offs and performance results. [READ] [VENDOR] — [SlateGit](https://slategit.com/blog/developer-portfolio-confidential-work-nda)
- Exemplar practice: Brittany Chiang names employers and some agency clients in her Experience section and links to public products and press coverage, with no code or case study for that work. [READ] — [brittanychiang.com](https://brittanychiang.com/)

### Inferences
- For an experienced developer the Experience section plus two or three anonymised or public-product case studies does the job that personal projects do for a junior. Where the product is public, linking to it and to press or release notes is the lowest-risk proof.
- Screenshots of a publicly available product are a different case from screenshots of internal tools; the SlateGit "no screenshots" rule is best read as applying to internal or client-confidential interfaces. Neither source draws this distinction explicitly.

### Gaps
- No authoritative legal or employer-side source was found; what is permitted depends on the actual contract.
- No hiring-manager source was found stating how they weigh anonymised case studies against open code.

---

## 4. What should the hero / above-the-fold area say?

### Takeaway
Name, target role and one specific, provable claim in a single short line, an optional one-line proof or domain subheadline, and one clear next action; avoid greetings, "passionate" language and anything that pushes the text below the fold. Evidence is practitioner opinion plus exemplars.

### Cited Findings
- Exemplar: Brittany Chiang's hero is her name, the headline "Frontend Engineer", a one-line tagline saying she builds accessible, pixel-perfect experiences for the web, then social links. No greeting, no animation required to reach the text. [READ] — [brittanychiang.com](https://brittanychiang.com/)
- Exemplar: Lee Robinson opens with his name and a plain two-paragraph bio stating current role, notable past employers and years of experience; no tagline. [READ] — [leerob.com](https://leerob.com/)
- "I'm a passionate developer who loves building things" is called "the most common sentence in developer portfolios." [READ] — [dev.to](https://dev.to/robobobboy/i-audited-50-developer-portfolios-heres-what-they-all-get-wrong-j84)
- SlateGit headline rules (July 2026): name the role you are targeting, not your current title; make one claim you can prove with a clickable project; anchor it to a domain, stack or problem type; pattern "[Role] who [specific outcome or capability]"; under about 12 words; role and value in the headline, proof or domain in the subheadline. [READ] [VENDOR] — [SlateGit](https://slategit.com/blog/portfolio-hero-section-headline-that-gets-interviews)
- SlateGit before/after examples: "Hi, I'm a frontend developer" becomes "Frontend developer building fast, accessible interfaces in React"; "Aspiring mobile developer" becomes "iOS developer building offline-first apps for low-connectivity users"; "Passionate full-stack developer" becomes "Full-stack developer who ships end-to-end features, from schema to UI". [READ] [VENDOR] — [SlateGit](https://slategit.com/blog/portfolio-hero-section-headline-that-gets-interviews)
- Above the fold should hold three things: headline, one-line subheadline, one next action (usually a link to the best project). Do not crowd it with bio, tech icons and several buttons. Do not place the headline under a large image or animation. The first project below must back up the headline's claim. [READ] [VENDOR] — [SlateGit](https://slategit.com/blog/portfolio-hero-section-headline-that-gets-interviews)
- Listed headline mistakes: restating a job title as news, third person, leading with feelings ("passionate", "love to"), puns in place of claims, mismatch with the projects, missing subheadline. [READ] [VENDOR] — [SlateGit](https://slategit.com/blog/portfolio-hero-section-headline-that-gets-interviews)
- General web copy guidance: convey core value in about 10 words or fewer; a hero headline is an elevator pitch. (Not developer-specific.) [SNIPPET] [VENDOR] — [DreamHost](https://www.dreamhost.com/blog/homepage-hero-design/)

### Inferences
- Two valid patterns exist: a tagline hero (Chiang) and a plain-prose bio hero (Robinson). The prose form relies on recognisable employers; a tagline with a specific claim suits someone less known.
- For an experienced developer, seniority signals (years, domain, scale, notable employers) are the natural "proof" subheadline; the SlateGit examples are aimed at juniors and omit them.

### Gaps
- No tested data on headline wording for developer sites; no hiring-manager source on whether a photo, location or availability statement belongs in the hero.

---

## 5. What role do a blog, technical writing, open source, talks and testimonials play?

### Takeaway
Writing is the most consistently recommended extra: a small amount of public writing and one well-documented project puts a candidate ahead of most applicants, and for very senior people writing can be the entire site. No evidence was found on testimonials or talks.

### Cited Findings
- Simon Willison (2021): "you don't have to put very much work at all into public creativity in order to stand out as a job candidate." Recipe: "Start a blog. Post an interesting technical article to it once or twice a year"; "Build a small personal project and put the code on GitHub"; add a README with description and screenshots. Most candidates "won't have anything like that", so "You will jump straight to the top of the hiring manager's mental list." [READ] — [simonwillison.net](https://simonwillison.net/2021/Jul/17/standing-out/)
- Willison's caveat: "you will very quickly hit the law of diminishing returns"; do more only because you want the skills and community. [READ] — [simonwillison.net](https://simonwillison.net/2021/Jul/17/standing-out/)
- Profy recommends blog or dev.to posts about problems solved and lessons learned, and detailed READMEs, ahead of building a portfolio site. [READ] [VENDOR] — [dev.to / Profy](https://dev.to/profydev/this-survey-among-60-hiring-managers-reveals-don-t-waste-your-time-on-a-react-portfolio-website-17ge)
- "Writing" is listed among the practices of the best portfolios in the 50-portfolio audit. [READ] — [dev.to](https://dev.to/robobobboy/i-audited-50-developer-portfolios-heres-what-they-all-get-wrong-j84)
- Exemplar: Chiang's Writing section is four posts spanning 2019 to 2026, each with year, title and thumbnail; a low-volume blog is presented without apology. [READ] — [brittanychiang.com](https://brittanychiang.com/)
- Exemplar: Robinson's site is essentially notes and essays (ten topic pages, eight posts from 2021 to 2026). [READ] — [leerob.com](https://leerob.com/)
- Open source as proof: Chiang shows install counts and star/fork counts on her own open-source projects. [READ] — [brittanychiang.com](https://brittanychiang.com/)
- One hiring manager says they read GitHub repos for project structure, test coverage and commit history. [SNIPPET] — dev.to comment threads, e.g. [comment](https://dev.to/brian_curricular/comment/2cei3)

### Inferences
- A dated, sparse blog is acceptable if posts are substantial; showing year only (as Chiang does) avoids the "abandoned blog" look that month-level dates create.
- Case studies and blog posts can be the same content: a write-up of a hard problem serves both.

### Gaps
- Testimonials: no source found, for or against, in a developer job-search context. They are standard on freelance sites; their effect on employers is unknown.
- Talks: no source found beyond Willison's personal statement that speaking helped his career.
- No data on how much open-source contributions to others' projects (as opposed to own projects) count.

---

## 6. Most frequently cited mistakes

### Takeaway
The recurring complaints are trivial or tutorial projects, no live demo, no explanation of the hard parts, generic self-description, skill percentage bars, broken or outdated content, and failing basics (mobile, accessibility, speed, typos).

### Cited Findings
- **Skill bars / percentages**: unclear ("What does that mean?"); reviewers recognise roughly three levels: none, learning, confident. List what you are confident in and what you are learning instead. [READ] — [freeCodeCamp](https://www.freecodecamp.org/news/i-reviewed-fifty-portfolios-on-reddit-and-this-is-what-i-learned-e5d2b43150bc/)
- **Long tool lists without depth** read as shallow use of each tool. (QA-oriented post.) [SNIPPET] — [dev.to](https://dev.to/qawalah/3-portfolio-mistakes-hiring-managers-spot-instantly-32ma)
- **Toy and tutorial projects**: "A weather app. A to-do list. A calculator." say nothing about the developer; "Build something you'd actually use." [READ] — [dev.to](https://dev.to/robobobboy/i-audited-50-developer-portfolios-heres-what-they-all-get-wrong-j84). Clones (Netflix, Twitter) are said to be spotted in seconds. [SNIPPET] — probably [Scrimba](https://scrimba.com/articles/how-to-build-a-web-developer-portfolio-that-gets-you-hired) [VENDOR]
- **No live demo**; **under-explaining the hard parts**; **missing or generic About**. [READ] — [dev.to](https://dev.to/robobobboy/i-audited-50-developer-portfolios-heres-what-they-all-get-wrong-j84)
- **Accessibility failures** were the most common failure in 50 portfolios; the reviewer tries keyboard navigation first: "If that's not possible, I know that the applicant doesn't have accessibility on their mind." Poor text contrast is the other. [READ] — [freeCodeCamp](https://www.freecodecamp.org/news/i-reviewed-fifty-portfolios-on-reddit-and-this-is-what-i-learned-e5d2b43150bc/)
- **Ignoring mobile**: reviewers resize the window to test. [READ] — [freeCodeCamp](https://www.freecodecamp.org/news/i-reviewed-fifty-portfolios-on-reddit-and-this-is-what-i-learned-e5d2b43150bc/)
- **Every project on the same crutch framework** (Bootstrap and jQuery in 2016). [READ] — [freeCodeCamp](https://www.freecodecamp.org/news/i-reviewed-fifty-portfolios-on-reddit-and-this-is-what-i-learned-e5d2b43150bc/)
- **Hidden or exaggerated individual contribution** on team projects. [READ] — [freeCodeCamp](https://www.freecodecamp.org/news/i-reviewed-fifty-portfolios-on-reddit-and-this-is-what-i-learned-e5d2b43150bc/)
- **Broken links and outdated information**: "Websites have to be maintained." [READ] — [dev.to / Profy](https://dev.to/profydev/this-survey-among-60-hiring-managers-reveals-don-t-waste-your-time-on-a-react-portfolio-website-17ge); dead links also in the audit checklist — [dev.to](https://dev.to/robobobboy/i-audited-50-developer-portfolios-heres-what-they-all-get-wrong-j84)
- **Poor visual design** makes a candidate look incompetent even if the site works. [READ] — [dev.to / Profy](https://dev.to/profydev/this-survey-among-60-hiring-managers-reveals-don-t-waste-your-time-on-a-react-portfolio-website-17ge)
- **Template look**: following a template is "not optimized for appealing to prospective employers." [READ, landing page] — [joshwcomeau.com](https://www.joshwcomeau.com/effective-portfolio/); sameness of structure and nav — [freeCodeCamp](https://www.freecodecamp.org/news/i-reviewed-fifty-portfolios-on-reddit-and-this-is-what-i-learned-e5d2b43150bc/)
- **Text hidden behind a large image or animation**; **crowded first screen**. [READ] [VENDOR] — [SlateGit](https://slategit.com/blog/portfolio-hero-section-headline-that-gets-interviews)
- **Walls of text / unnecessary detail**: hiring managers rarely read everything. [READ] — [NN/g](https://www.nngroup.com/articles/ux-design-portfolios/)
- **Showing only the finished product** with no process. [READ] — [NN/g](https://www.nngroup.com/articles/ux-design-portfolios/)
- **Slow load** (target under 3 seconds, author's own figure). [READ] — [dev.to](https://dev.to/robobobboy/i-audited-50-developer-portfolios-heres-what-they-all-get-wrong-j84)
- **Typos, placeholder text, hard-to-find contact details**. [SNIPPET] — search results including [Scrimba](https://scrimba.com/articles/how-to-build-a-web-developer-portfolio-that-gets-you-hired) [VENDOR]; proofreading also in [freeCodeCamp](https://www.freecodecamp.org/news/i-reviewed-fifty-portfolios-on-reddit-and-this-is-what-i-learned-e5d2b43150bc/) [READ]

### Inferences
- The mistakes fall into three groups: weak evidence (toy projects, no demo, no trade-offs, skill bars), weak communication (generic copy, walls of text, buried headline), and weak craft (broken links, mobile, accessibility, speed). For a web developer the third group is disqualifying because the site is itself a work sample.
- "Heavy animation" as a mistake is supported here only indirectly (headline buried under animation; load time). No source read states that animation as such puts reviewers off.

### Gaps
- No frequency data: none of the "I reviewed N portfolios" posts reports counts per mistake.
- Most mistake lists are aimed at juniors; no source lists mistakes specific to senior candidates.

---

## 7. Exemplary portfolios and what they do well

### Takeaway
Only Brittany Chiang's and Lee Robinson's sites were examined directly; they show two successful models, a compact single-page professional profile and a writing-first personal site. Roundup articles naming exemplars are mostly from hosting and site-builder vendors and give little reasoning.

### Cited Findings
- **Brittany Chiang** is described in a 2026 roundup as probably the most referenced portfolio in developer communities. [SNIPPET] — [devplaybook.cc](https://devplaybook.cc/blog/best-developer-portfolio-examples-2025) or [dev.to roundup](https://dev.to/_d7eb1c1703182e3ce1782/best-developer-portfolio-examples-2026-2d8m)
- What her current site does, observed directly: role-and-value hero in two lines; three-item anchor nav; skip-to-content link; About that names current employer and focus and ends with personal interests; Experience as dated entries with title progression, linked employers, named clients, links to public products and press, and tech tags per role; "View Full Résumé" link to a PDF; four curated projects with images, tags and adoption numbers; link to a full project archive; four writing links; footer crediting the tools used. An earlier version of the site is itself listed as a project with 6k+ stars and 3k+ forks, which indicates how widely it was copied. [READ] — [brittanychiang.com](https://brittanychiang.com/)
- **Lee Robinson**: text-only page, bio naming current and past roles and 15 years of experience, a mailto link in the bio, topic notes and dated essays. No projects, resume or menu. [READ] — [leerob.com](https://leerob.com/)
- **Simon Willison** is an example of the blog-as-portfolio approach; he credits nearly twenty years of blogging, talks and open source for his career. [READ] — [simonwillison.net](https://simonwillison.net/2021/Jul/17/standing-out/)
- A Hostinger roundup places a Brittany Chiang heading above text describing a different developer's site, an example of how unreliable these roundups are. [SNIPPET] [VENDOR] — [Hostinger](https://www.hostinger.com/ca/tutorials/web-developer-portfolio/)
- Other roundups found, not read: [Elementor](https://elementor.com/blog/best-web-developer-portfolio-examples/) [VENDOR], [Colorlib](https://colorlib.com/wp/developer-portfolios/) [VENDOR], [SiteGround](https://www.siteground.com/academy/web-developer-portfolio) [VENDOR].

### Inferences
- The more established the person, the less the site needs: Robinson's reputation lets him drop projects and resume entirely. A developer in an active job search without that name recognition is better served by the Chiang model.
- What Chiang's site does that generic advice misses: it treats employment as the main evidence, attaches technologies to roles instead of a skills section, and separates a curated front page from a complete archive.

### Gaps
- Josh Comeau's and Cassidy Williams' sites were not examined; no sourced claims about them are made here.
- No hiring-manager source was found explaining why any named portfolio is effective; "exemplary" status rests on popularity among developers.

---

## 8. Resume, contact and calls to action

### Takeaway
Keep a PDF resume linked from the site because many hiring processes require a file, optionally alongside an HTML version, and make email contact obvious; sourced guidance on contact forms and call-to-action wording is nearly absent.

### Cited Findings
- Exemplar: Chiang links "View Full Résumé" to a PDF directly beneath the Experience list, so the on-page experience summary acts as the HTML resume and the PDF as the formal document. Contact is via social links (GitHub, LinkedIn and others); no form. [READ] — [brittanychiang.com](https://brittanychiang.com/)
- Exemplar: Robinson has no resume and gives a mailto link inside his bio plus one social link. [READ] — [leerob.com](https://leerob.com/)
- The hero should offer one next action, usually a link to the best project. [READ] [VENDOR] — [SlateGit](https://slategit.com/blog/portfolio-hero-section-headline-that-gets-interviews)
- Profy's resume advice: clean template, proofread, concise, with links to projects. [READ] [VENDOR] — [dev.to / Profy](https://dev.to/profydev/this-survey-among-60-hiring-managers-reveals-don-t-waste-your-time-on-a-react-portfolio-website-17ge)
- A PDF resume is still needed alongside a portfolio site for job boards and direct applications; some recruiters reportedly treat a PDF as mandatory; some employers ask for Word or plain text instead; follow the posting's instructions. [SNIPPET] — forum-level sources including [dev.to comment](https://dev.to/jfrankcarr/comment/2eop), [Blind thread](https://www.teamblind.com/post/why-dont-recruiters-look-at-web-based-resumes-5ymaem1s)
- An HTML resume signals web skill and gives one always-current URL, but has lower compatibility with applicant tracking systems than a PDF. [SNIPPET] — [scale.jobs](https://scale.jobs/blog/interactive-resumes-vs-traditional-portfolios) [VENDOR], [A List Apart](https://alistapart.com/article/a-case-for-responsive-resumes/)
- Links inside the PDF (portfolio, LinkedIn) should be clickable. [SNIPPET] — search results on resume formats, e.g. [Zety](https://zety.com/blog/pdf-word-resume) [VENDOR]
- NN/g on format generally: a website is easy to find and view but harder to tailor per job; a PDF or deck can be tailored but must be sent directly. [READ] — [NN/g](https://www.nngroup.com/articles/ux-design-portfolios/)

### Inferences
- A sensible arrangement: experience summary in HTML on the site, a "Résumé (PDF)" link next to it and in the header or footer, and the PDF linking back to the site and case studies. The PDF covers recruiters and tracking systems; the site covers hiring managers and engineers.
- Both exemplars use plain links (mailto, LinkedIn) and no contact form, which suggests a form is unnecessary for a job search; a visible email address is the minimum.
- Since the website cannot be tailored per application (NN/g), tailoring belongs in the PDF resume and cover message, and the site should target one clear role.

### Gaps
- No source found comparing contact form versus mailto versus scheduling link for employer contact.
- No source found on call-to-action wording ("Hire me", "Open to work", availability banners) or on stating location, work authorisation or remote preference.
- Whether to host the resume as a file download or a print-styled HTML page is not addressed by any hiring-side source found.
