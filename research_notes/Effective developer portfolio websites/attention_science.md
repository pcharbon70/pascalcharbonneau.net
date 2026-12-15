# Attention science: first impressions, reading behaviour and engagement, applied to a developer portfolio

Reading notes for the report writer:

- Each finding carries an "Implication" line for a software developer's portfolio. Those lines are my translation, not something the cited study tested. No study found here tested developer portfolios or hiring managers reading them.
- Evidence strength is tagged: **[strong]** = meta-analysis or replicated lab finding; **[moderate]** = single peer-reviewed study or consistent practitioner research; **[weak/contested]** = industry data, failed replications, or disputed effect.
- Where I report numbers from a secondary description of a paper (not the paper itself), I say so.

## 1. How fast do people form first impressions of a website, and what drives them?

### Takeaway
Visual-appeal judgments of a web page are formed within about 50 ms and barely change with longer viewing; the two best-documented drivers are low visual complexity and high prototypicality (looking like what a site of that kind is expected to look like). These are lab results on static screenshots rated by students, and they measure appeal, not whether someone stays, reads or hires.

### Cited Findings
- **[moderate]** Lindgaard, Fernandes, Dudek & Brown (2006), "Attention web designers: You have 50 milliseconds to make a good first impression!", *Behaviour & Information Technology* 25(2), 115-126. Three studies: appeal ratings after two 500 ms exposures correlated r = .97; ratings after 500 ms vs. unlimited viewing correlated r = .98; ratings after 50 ms vs. 500 ms correlated r = .97. Samples were 100, 50 and 50 screenshots. (Correlations as summarised in Tuch et al. 2012, not read from the original.) — [Crossref DOI record](https://doi.org/10.1080/01449290500330448); [Tuch et al. 2012 PDF, literature review](https://static.googleusercontent.com/media/research.google.com/en//pubs/archive/38315.pdf); [Nature news coverage](https://www.nature.com/articles/news060109-13)
  - Implication: the hero area is judged as a picture before a word is read; get layout, spacing and typography right before polishing copy.
- **[moderate]** Tuch, Presslaber, Stöcklin, Opwis & Bargas-Avila (2012), *International Journal of Human-Computer Studies* 70(11), 794-811 (University of Basel / Google). Study 1: n = 59 (45 female, mainly psychology undergraduates), 120 company-website screenshots, exposure 50 / 500 / 1000 ms. Main effects on rated beauty: visual complexity F(1.8, 99.9) = 77.6, partial eta squared = .58; prototypicality F(1.0, 56.0) = 241.4, partial eta squared = .81. Exposure time had no significant effect. — [Tuch et al. 2012 PDF](https://static.googleusercontent.com/media/research.google.com/en//pubs/archive/38315.pdf); [Google Research publication page](https://research.google/pubs/pub38315/)
  - Implication: a conventional layout (name and role top-left, nav at top, projects as cards or a list) beats a novel one on first impression.
- **[moderate]** Same paper, interaction: the benefit of prototypicality was large at low and medium complexity (Cohen's d = 1.96 and 1.79) and small at high complexity (d = .24). — [Tuch et al. 2012 PDF](https://static.googleusercontent.com/media/research.google.com/en//pubs/archive/38315.pdf)
  - Implication: familiarity only pays off if the page is also uncluttered; a conventional but busy page loses most of the advantage.
- **[moderate]** Same paper, Study 2: n = 82, 80 screenshots, exposure 17 / 33 / 50 ms. At 17 ms complexity already had an effect (partial eta squared = .38) and prototypicality a weaker one (.19); at 33 and 50 ms the two were about equal (.65 / .66 and .57 / .66). — [Tuch et al. 2012 PDF](https://static.googleusercontent.com/media/research.google.com/en//pubs/archive/38315.pdf)
  - Implication: clutter is detected first; reduce the number of distinct visual elements above the fold before anything else.
- **[moderate]** Google's own summary of the Tuch study: users judge sites as beautiful or not within 1/50th to 1/20th of a second, and "visually complex" sites are consistently rated less beautiful than simpler ones; highly prototypical, simple sites are rated best. — [Google Research blog, Aug 2012](https://research.google/blog/users-love-simple-and-familiar-designs-why-websites-need-to-make-a-great-first-impression/)
- **[moderate]** Reinecke, Yeh, Miratrix, Mardiko, Zhao, Liu & Gajos (2013), CHI '13, pp. 2049-2058. 548 online volunteers rated 450 websites after 500 ms. Computational models of perceived colourfulness and visual complexity explained roughly half the variance in appeal ratings; complexity mattered much more than colourfulness; age and education added explanatory power. — [Reinecke et al. 2013 PDF](https://kgajos.seas.harvard.edu/papers/reinecke13aesthetics.pdf); [Harvard project page](https://www.eecs.harvard.edu/~kgajos/papers/2013/reinecke13predicting.shtml)
  - Implication: restraint in layout matters more than the colour palette; there is no single "best" look across all visitors.
- **[moderate]** Reinecke & Gajos (2014), CHI '14, "Quantifying Visual Preferences Around the World": preferred levels of colourfulness and complexity vary by country, age and gender. — [Reinecke & Gajos 2014 PDF](https://iis.seas.harvard.edu/papers/reinecke14visual.pdf)
  - Implication: design for the likely audience (technical hiring managers, peers), not for a universal aesthetic.
- **[strong, for faces]** Willis & Todorov (2006), *Psychological Science*: trait judgments from a face after 100 ms correlated highly with judgments made with no time limit; longer exposure raised confidence more than it changed the judgment; the strongest correlation was for trustworthiness. — [PubMed](https://pubmed.ncbi.nlm.nih.gov/16866745/)
  - Implication: if a portrait is used it is judged as fast as the layout; see section 5 for the hiring evidence and its risks.

### Inferences
- Because exposure time (50 ms to 1 s) did not change ratings in Tuch et al., a visitor's aesthetic verdict is effectively fixed before any content is read. Content can only confirm or fight that verdict.
- "Creative" developer portfolios (unusual navigation, heavy visual effects) trade prototypicality and low complexity for memorability. The cited evidence says that trade costs first-impression appeal; it says nothing about memorability, so the net effect is unknown.

### Gaps
- None of these studies measured behaviour (staying, scrolling, contacting). They measured ratings of screenshots. The link from 50 ms appeal to real engagement is assumed, not shown here.
- Tuch et al. list limitations themselves: static screenshots, and a sample that is mostly young psychology students from one culture.
- I did not open the original Lindgaard paper (paywalled); the correlations come from Tuch et al.'s summary.
- No study found on first impressions of personal or portfolio sites specifically. The stimuli were company websites.

## 2. What does web credibility research say?

### Takeaway
People judge a site's credibility mostly from what they notice first, and what they notice first is visual design, not credentials. Better-looking interfaces are also judged easier to use before and after use, though the size and direction of that link is disputed.

### Cited Findings
- **[moderate]** Fogg, Soohoo, Danielson et al. (2002), "How Do People Evaluate a Web Site's Credibility?" (Stanford Persuasive Technology Lab / Consumer WebWatch). 2,684 people rated the credibility of two live sites each in one of ten content areas and commented on why. "Design look" was the most frequent theme, present in 46.1% of comments. — [Consumer Reports / Consumer WebWatch report page](https://advocacy.consumerreports.org/research/how-do-people-evaluate-a-web-sites-credibility/)
  - Note: secondary sources often restate this as "46.1% of participants"; the original counts comments. Use the comment framing.
  - Implication: a dated or broken-looking portfolio costs credibility before the project list is read.
- **[moderate]** Fogg (2003), Prominence-Interpretation Theory (CHI '03 extended abstracts): a credibility judgment needs two steps. The user notices an element (prominence), then judges it (interpretation). An element that is not noticed has no effect on credibility. NN/g notes the underlying research rests on self-report. — [NN/g summary](https://www.nngroup.com/articles/prominence-interpretation-theory/); [Stanford Web Credibility Research](https://credibility.stanford.edu/research)
  - Implication: evidence of competence (employer names, shipped products, numbers) must sit where the eye lands; credentials buried on an "About" page do not count.
- **[moderate]** Stanford Web Credibility guidelines (Fogg, 2002) state that sites benefit or suffer from their appearance in the way human communicators do; the published guidelines also include showing a real person or organisation behind the site, making contact easy, keeping content current and avoiding errors. — [Stanford Web Credibility Research](https://credibility.stanford.edu/research)
  - Implication: real name, real contact route, visible "last updated" signals, no typos or dead links.
- **[moderate]** Kurosu & Kashimura (1995): across ATM layouts, judged beauty and judged ease of use ("apparent usability") correlated r = .59. Tractinsky (1997, CHI) replicated this in Israel with very high correlations. — [Tractinsky CHI 97 paper](https://chi1997.acm.org/proceedings/paper/nt.html)
- **[moderate]** Tractinsky, Katz & Ikar (2000), "What is beautiful is usable", *Interacting with Computers* 13(2): after actually using an ATM-like system, the system's aesthetics affected post-use ratings of both aesthetics and usability, while its actual usability did not affect those ratings. — [Oxford Academic abstract](https://academic.oup.com/iwc/article-abstract/13/2/127/898608)
  - Implication: visual polish buys tolerance for small usability flaws (the aesthetic-usability effect, a form of halo effect).
- **[contested]** Monk & Lelos (2007) argue the causal direction is unclear: their manipulations support "usable is beautiful" and do not establish "beautiful is usable". — [Monk & Lelos PDF](https://www-users.york.ac.uk/~am1/HOIT07MonkLelos.pdf)
  - Implication: do not rely on polish to hide broken navigation or slow pages.
- **[moderate]** Nielsen & Morkes (1997): credibility came up unprompted as a concern for 7 participants; the authors suggest promotional claims make readers spend effort doubting them, which may be part of why objective wording scored 27% better on measured usability. — [NN/g, "Concise, Scannable, and Objective"](https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/)
  - Implication: state facts ("cut build time from 14 min to 3 min"), not adjectives ("passionate, results-driven engineer").

### Inferences
- Section 1 and section 2 point the same way: the visual impression formed in under a second sets the credibility prior that the content then has to work with.
- For a developer, the site is also a work sample. A visible bug, layout break or slow load is both a design-look failure and direct evidence about the skill being sold. This is my inference; no study cited tests it.

### Gaps
- The Stanford data are from 2002. Web conventions and user sophistication have changed; I found no modern replication of the 46.1% figure.
- I could not retrieve Hassenzahl & Monk (2010), which is usually cited as finding the beauty-to-usability inference weak and indirect. Treat that claim as unverified.
- The full ten Stanford guidelines were not retrieved verbatim; the list above is partial and paraphrased from the lab's research page.

## 3. How do people read on the web?

### Takeaway
Most visitors scan, read a small share of the words, spend most of their attention near the top, and decide whether to stay in roughly the first 10 seconds. Pages written short, scannable and factual measurably outperform promotional prose. Much of this evidence is practitioner research (NN/g) or industry analytics, with small samples or old data.

### Cited Findings
- **[moderate]** Nielsen & Morkes (1997): 79% of test users always scanned any new page; 16% read word by word. — [NN/g, "How Users Read on the Web"](https://www.nngroup.com/articles/how-users-read-on-the-web/)
  - Implication: write the page for the scanner; the full reader is the exception.
- **[moderate]** Same research programme, Study 3 (51 experienced web users; 81 users across three studies). Measured usability versus a promotional control: concise version +58%, scannable +47%, objective +27%, all three combined +124%. Users "detest anything that seems like marketing fluff or overly hyped language". — [NN/g, "Concise, Scannable, and Objective"](https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/)
  - Implication: halve the word count, use headings and bullets, remove self-praise. This is the largest single documented copy effect in these notes, though from one 1997 study on one site.
- **[moderate]** Nielsen (2008), re-analysing Weinreich, Obendorf, Herder & Mayer (2008, *ACM Transactions on the Web*; 25 users' instrumented browsers, data from 2005): the average page view contained 593 words; users had time to read at most 28% of the words, and about 20% is the realistic estimate. Each extra 100 words added about 4.4 seconds of dwell time, enough to read roughly 18% of the added words. — [NN/g, "How Little Do Users Read?"](https://www.nngroup.com/articles/how-little-do-users-read/)
  - Implication: assume one word in five gets read; every sentence added dilutes the ones that matter.
- **[moderate]** NN/g eye-tracking (pattern first reported 2006; 2017 follow-up heatmap from 47 people showed it unchanged after 11 years). The F-pattern appears only when three conditions hold: text has little or no web formatting, the user is trying to be efficient, and the user is not committed enough to read everything. The first lines and the first words of each line get the most fixations. NN/g calls the pattern "bad for users and businesses" and the default "when there are no strong cues". — [NN/g, "F-Shaped Pattern of Reading on the Web"](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)
  - Implication: the F-pattern is a symptom of unformatted text, not a layout to design towards.
- **[moderate]** Same article, other scanning patterns: layer-cake (eyes read headings and skip body text), spotted (hunting for a specific word, number or link), marking (eyes stay put while the page scrolls, more common on mobile), bypassing, and commitment (reads nearly everything, only when highly motivated). Recommended fixes: key points in the first two paragraphs, headings that start with the informative words, bold key phrases, descriptive link text, bullets, and cutting content. — [NN/g, "F-Shaped Pattern of Reading on the Web"](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)
  - Implication: aim for layer-cake scanning. Each project heading should make sense alone ("Payments API: 40% fewer failed charges"), and link text should name the destination.
- **[moderate]** Inverted pyramid: the 1997 NN/g guidance recommends starting with the conclusion, one idea per paragraph, highlighted keywords and half the word count of conventional writing. — [NN/g, "How Users Read on the Web"](https://www.nngroup.com/articles/how-users-read-on-the-web/)
  - Implication: lead each case study with the result, then the how.
- **[moderate]** Liu, White & Dumais (2010, SIGIR, Microsoft Research): dwell times on 205,873 pages (over 2 billion dwell times) fit a Weibull distribution; 99% of pages show "negative aging", meaning the longer a visitor has stayed, the less likely they are to leave in the next moment. — [Microsoft Research publication page](https://www.microsoft.com/en-us/research/publication/understanding-web-browsing-behaviors-through-weibull-analysis-of-dwell-time/)
- **[weak to moderate]** Nielsen's (2011) reading of that curve: the first 10 seconds are critical for the stay-or-leave decision; the leave rate stays high until about 30 seconds and then flattens; the average visit is a little under a minute. The 10 s and 30 s marks are Nielsen's interpretation of the chart, not thresholds stated in the paper. — [NN/g, "How Long Do Users Stay on Web Pages?"](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/)
  - Implication: who you are, what you build and for whom must be readable in under 10 seconds without scrolling.
- **[moderate]** NN/g eye-tracking (2018 data): users spent about 57% of viewing time above the fold (down from about 80% in 2010) and 74% in the first two screenfuls; the remaining 26% was spread thinly down the rest of the page. NN/g notes the analysis ignores page length, so short pages and early exits inflate the top-of-page share. — [NN/g, "Scrolling and Attention"](https://www.nngroup.com/articles/scrolling-and-attention/)
  - Implication: people do scroll, but put the best project and the contact route in the first two screens.
- **[weak]** Chartbeat (Tony Haile, *Time*, 2014): in a sample of about 2 billion page views, 55% got under 15 seconds of active attention; restricted to article pages, about one in three visits still got under 15 seconds. Vendor data from news publishers, methodology not peer reviewed, now over a decade old. — [Time, "What You Think You Know About the Web Is Wrong"](https://time.com/12933/what-you-think-you-know-about-the-web-is-wrong/)
  - Implication: expect roughly half of visits to end almost immediately; design the first screen to work as a complete message for them.

### Inferences
- Combining the 20%-of-words estimate with the fold data: a visitor who gives the home page 30 seconds probably reads about 100 words, mostly headings and openings near the top. The portfolio's entire pitch should survive on that sample.
- Negative aging suggests a two-stage design: a first screen that earns the first 10 seconds, then depth (case studies) for the minority who stay, who are also the most likely to read in commitment mode.
- A recruiter or hiring manager arriving from a CV link is more motivated than a news reader, so Chartbeat-style abandonment rates probably overstate the problem for a portfolio. No data found to confirm this.

### Gaps
- NN/g studies are practitioner research with small samples and no peer review; the headline numbers (+124%, 79%, 20%) come from 1997-2008 on desktop.
- I found no engagement data specific to portfolio or personal sites, and no primary Chartbeat scroll-depth figures (the Slate "You Won't Finish This Article" piece was not retrieved).
- No retrieved evidence on mobile reading share for portfolio visitors.

## 4. Narrative, storytelling, concreteness and memory or persuasion

### Takeaway
Stories reliably shift beliefs and attitudes, but the pooled effects are small (r about .17 to .23), and whether a story beats numbers depends on how emotionally involved the reader is. The identifiable-victim effect, often cited as proof that single concrete cases beat statistics, largely disappears under publication-bias correction.

### Cited Findings
- **[strong]** Braddock & Dillard (2016), *Communication Monographs*, meta-analysis of 74 studies: exposure to a narrative vs. no message shifted narrative-consistent beliefs (k = 37, N = 7,376, r = .17), attitudes (k = 40, N = 7,132, r = .19), intentions (k = 28, N = 5,211, r = .17) and behaviours (k = 5, N = 978, r = .23). Medium and research design did not moderate the effect; fictionality gave mixed results. Figures taken from citing sources, not the paper itself. — [DOI](https://doi.org/10.1080/03637751.2015.1128555); [citing review, Frontiers in Psychology 2021](https://www.frontiersin.org/articles/10.3389/fpsyg.2021.664160/pdf)
  - Implication: a short true project story is worth including, but expect a modest lift, not a transformation.
- **[strong]** van Laer, de Ruyter, Visconti & Wetzels (2014), *Journal of Consumer Research* 40(5), 797-817: meta-analysis of 132 effect sizes from 76 articles on narrative transportation (absorption in a story), modelling its antecedents (storyteller and story-receiver factors) and its consequences for beliefs, attitudes and intentions. A later meta-analysis by the same group (138 effects, 64 articles) found stronger transportation effects for user-generated than professionally produced stories. I did not retrieve the pooled effect sizes. — [City Research Online record](https://openaccess.city.ac.uk/id/eprint/6755/); [follow-up preprint](https://openaccess.city.ac.uk/id/eprint/20810/1/SSRN-id3156933.pdf)
  - Implication: a first-person account in the developer's own plain voice fits the conditions under which transportation is stronger than polished agency-style copy.
- **[moderate]** Green & Brock (2000), *Journal of Personality and Social Psychology* 79(5), 701-721, introduced the transportation scale and the claim that more transported readers hold more story-consistent beliefs. Cited here as the origin of the construct; I did not open the paper. — [DOI](https://doi.org/10.1037/0022-3514.79.5.701)
- **[strong, conditional]** Freling, Yang, Saini, Itani & Abualsamh (2020), *Organizational Behavior and Human Decision Processes* 160, 51-67, meta-analysis of 61 papers: anecdotal evidence outweighs statistical evidence when emotional engagement is high (severe threat, health, personal stake); statistical evidence is more persuasive when engagement is low (low severity, non-health issues, issues affecting others). — [RePEc record](https://ideas.repec.org/a/eee/jobhdp/v160y2020icp51-67.html)
  - Implication: a hiring manager assessing a stranger is a low-emotional-engagement reader judging "an issue affecting others", so numbers should lead and the story should support them, not the other way round.
- **[contested]** Identifiable-victim effect. Lee & Feeley (2016), *Social Influence*: meta-analysis of 41 effects found a significant but very small effect, r = .05. A later Bayesian re-analysis (Maier et al.) reports moderate evidence of publication bias and strong evidence for no effect (BF01 = 14.93, model-averaged r = 0.002); the three highest-powered studies showed near-zero effects. Maier figures are from a citing paper. — [Lee & Feeley record](https://pure.skku.edu/en/publications/the-identifiable-victim-effect-a-meta-analytic-review/); [citing article, Judgment and Decision Making](https://www.cambridge.org/core/product/3DA967642DBCD4E6117CCA104F3D6854/core-reader)
  - Implication: do not justify "one vivid example beats any metric" with this effect; the evidence does not support it.

### Inferences
- The best-supported combination for a portfolio case study is a quantified result stated first (statistical evidence for a low-involvement reader, inverted pyramid from section 3), followed by a brief narrative of the problem and the decision made (small but reliable narrative effect, plus evidence of judgment).
- Problem-solution-result and STAR (situation, task, action, result) structures are consistent with these findings because they are short narratives that end on a concrete outcome. That is a fit argument, not a tested claim.

### Gaps
- I found no peer-reviewed study testing STAR or problem-solution-result formats against alternatives for written self-presentation. STAR's standing comes from structured-interview practice, not from reading or persuasion experiments.
- I did not retrieve primary sources on the concreteness effect in memory (Paivio's dual-coding work; Begg & Paivio; Sadoski on concrete text recall) or on narrative vs. expository recall. The common claim that stories are "22 times more memorable than facts" has no traceable primary study that I know of and should not be used.
- Narrative-persuasion studies mostly use health and social-issue messages with multi-paragraph stories. Transfer to three-sentence project summaries read by engineers is untested.
- Braddock & Dillard compare narrative to no message. That does not show narrative beats a well-written factual summary.

## 5. Self-presentation and personal branding in hiring

### Takeaway
People are judged on two dimensions, warmth and competence, and self-promotion raises competence ratings while risking likability; the best-evidenced fix is to let others make the claims. Profile photos have large measured effects on interview invitations, which is both an opportunity and a bias risk. Several headline findings here come from labs with replication or data-integrity questions.

### Cited Findings
- **[strong]** Fiske, Cuddy & Glick (2007), *Trends in Cognitive Sciences*, "Universal dimensions of social cognition: warmth and competence": review presenting warmth (trustworthiness, friendliness) and competence (capability) as the two basic dimensions on which people and groups are judged; targets high on one and low on the other draw ambivalent reactions (for example envy for competent-but-cold). — [Princeton record](https://collaborate.princeton.edu/en/publications/universal-dimensions-of-social-cognition-warmth-and-competence/)
  - Implication: a portfolio that shows only technical skill leaves the warmth dimension blank; show collaboration, mentoring, clear writing and credit given to teammates.
- **[moderate]** Cuddy, Glick & Beninger (2011), *Research in Organizational Behavior* 31, 73-98: review of how warmth and competence judgments shape hiring, evaluation and task allocation, and how people can manage those impressions. Abstract-level only; I did not read the chapter. — [Scilit record](https://www.scilit.net/publications/10b98f9846f2f3694a4591c9baa391ff)
- **[moderate]** Interview impression-management meta-analyses, as summarised in a 2017 *Frontiers in Psychology* review: self-promotion correlates r = .26 and other-focused tactics r = .13 with structured-interview ratings (Levashina et al. 2014); ingratiation r = .33 in lab and .21 in field studies (Higgins et al. 2003); self-presentation tactics affect interview ratings more than they predict job performance (Barrick et al. 2009, reported there as r = .47 vs. .15, attribution in the secondary source is not fully clear). — [Frontiers in Psychology 2017 review](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2017.00201/full)
  - Implication: plain statements of one's own achievements do help with evaluators; the question is how to make them without a likability cost.
- **[moderate, see caveat]** Sezer, Gino & Norton (2018), *Journal of Personality and Social Psychology* 114(1), 52-74: humblebragging (a boast disguised as a complaint or as humility) is common (70% of 646 respondents could recall a recent one) and is less effective than either straightforward bragging or complaining, because it reads as insincere; humblebraggers were liked less and treated less generously. — [DOI](https://doi.org/10.1037/pspi0000108); [HBS Working Knowledge summary](https://www.library.hbs.edu/working-knowledge/humblebragging-is-a-bad-strategy-especially-in-a-job-interview)
  - Caveat: co-author Francesca Gino has been the subject of data-fabrication findings on other papers; this paper has an entry in the Many Co-Authors audit project, which I did not review. Treat as provisional. — [Many Co-Authors entry](https://manycoauthors.org/gino/43)
  - Implication: state achievements directly; avoid "I somehow ended up leading..." or "humbled to announce".
- **[moderate]** Pfeffer, Fong, Cialdini & Portnoy (2006), *Personality and Social Psychology Bulletin* 32, 1362-1374, "Overcoming the Self-Promotion Dilemma": across three experiments, the same claims made by an intermediary rather than by the person produced higher likability and competence ratings and a higher recommended salary, even when the intermediary was known to be paid or was visibly present. — [Stanford GSB publication page](https://www.gsb.stanford.edu/faculty-research/publications/overcoming-self-promotion-dilemma-interpersonal-attraction-extra-help)
  - Implication: this is the best experimental basis for testimonials. A named quote from a manager or client saying "she cut our deploy time in half" outperforms the developer saying it, and it works even though readers know the developer chose the quote.
- **[moderate]** Baert (2018), *New Media & Society* 20(3), 1220-1239 (IZA DP 9584): field experiment in Belgium with fictitious applications differing only in the Facebook profile picture found via the applicant's name. Candidates with the most favourable picture got about 39% more interview invitations than those with the least favourable; the effect was about as large as that of a photo on the CV itself. — [IZA discussion paper](https://repec.iza.org/dp9584.pdf)
  - Implication: employers look applicants up, and the photo they find matters. A clear, friendly, well-lit portrait is likely to help.
- **[moderate]** Counter-evidence on the same channel: Manant, Pajak & Soulié found a 37% callback gap driven solely by perceived origin visible on a Facebook profile; Acquisti & Fong (*Management Science*) found no nationwide callback difference for religion or sexual orientation revealed online. — [Baert DP literature discussion](https://repec.iza.org/dp9584.pdf); [Acquisti & Fong](https://pubsonline.informs.org/doi/fpi/10.1287/mnsc.2018.3269)
  - Implication: a photo also exposes the developer to discrimination on appearance, ethnicity, age or gender. Including one is a personal risk decision, not a pure optimisation.
- **[moderate]** Promotional, subjective claims are distrusted by web readers and reduce measured usability (objective wording +27%). — [NN/g, "Concise, Scannable, and Objective"](https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/)
  - Implication: quantified achievements ("p95 latency 800 ms to 120 ms") are the objective-language form of self-promotion.

### Inferences
- Quantified results plus third-party quotes cover competence without the likability cost; a short, specific "how I work with people" note and a portrait cover warmth. This maps the two Fiske dimensions onto page elements; it is my synthesis, not a tested design.
- The interview meta-analyses concern live interaction. Written self-promotion on a site is read without the social cues that soften or sharpen it, so the transfer is uncertain.

### Gaps
- I found no peer-reviewed study measuring the effect of quantified versus unquantified achievements on resume or portfolio screening. The advice is near-universal among recruiters but I cannot cite experimental support.
- No LinkedIn-specific or developer-specific photo study was found. Baert's experiment is one country, one platform, 2010s.
- No primary research retrieved on "authenticity" in personal branding or on testimonial or social-proof effects on personal sites specifically. Cialdini's social-proof principle is well known but I did not retrieve a primary source applicable to hiring.
- Widely quoted "recruiters spend 6-7 seconds on a resume" figures come from an eye-tracking study by a job-board company (Ladders), not peer-reviewed research; not retrieved or verified here.

## 6. Cognitive load, choice overload, typography and motion

### Takeaway
The popular rules ("7 plus or minus 2 menu items", "more choices always hurt", Hick's law for navigation) are weaker than commonly presented: working memory is nearer four chunks, the average choice-overload effect is about zero, and Hick's law does not cleanly apply to scanning a menu. Typography evidence favours larger body text and moderate line length. Decorative motion slows people down and is not remembered.

### Cited Findings
- **[strong]** Cowan (2001), *Behavioral and Brain Sciences*: working-memory capacity is about four chunks on average, substantially fewer than Miller's 7 plus or minus 2. Cowan also notes that the capacity question is still debated and may be task-specific. — [PubMed](https://pubmed.ncbi.nlm.nih.gov/11515286/); [Cambridge full text](https://www.cambridge.org/core/journals/behavioral-and-brain-sciences/article/magical-number-4-in-shortterm-memory-a-reconsideration-of-mental-storage-capacity/44023F1147D4A1D44BDC0AD226838496)
  - Implication: memory limits apply to what a visitor must hold in mind, not to what is visible on screen. They justify three or four headline points, not a hard cap on nav items.
- **[contested]** Choice overload. Scheibehenne, Greifeneder & Todd (2010), *Journal of Consumer Research*: meta-analysis of 63 conditions from 50 experiments (N = 5,036) found a mean effect of essentially zero with large variance between studies, and no sufficient conditions for overload. — [Scheibehenne et al. 2010 PDF](https://abcwest.cogs.indiana.edu/pmwiki/pdf/scheibehenne.options.2010.pdf)
- **[contested]** Chernev, Böckenholt & Goodman (2015) argue the mean is uninformative and identify four moderators: choice-set complexity, decision-task difficulty, preference uncertainty and decision goal. McShane & Böckenholt (2018) re-analysed the same data and found the moderator effects depend on the outcome measured. Described from a citing paper. — [citing paper, NSF public access](https://par.nsf.gov/servlets/purl/10481276)
  - Implication: showing twelve projects is not harmful in itself. Overload is likelier when options are hard to compare and the visitor does not know what they want, which describes a hiring manager on an unsorted project grid. Curate three to five and label each by what it demonstrates.
- **[moderate, often misapplied]** Hick's law (Hick 1952; Hyman 1953): choice reaction time rises with the logarithm of the number of equally likely alternatives. In psychology it applies to choice-reaction tasks; HCI writers extend it to any set of options. It does not hold for finding a word in an unordered list (that needs linear scanning), and there are exceptions for highly familiar stimulus-response pairs. — [Wikipedia, Hick's law](https://en.wikipedia.org/wiki/Hick%27s_law); [critique of HCI use](https://core.ac.uk/download/362232415.pdf); [Interaction Design Foundation](https://ixdf.org/literature/article/the-hick-hyman-law-an-argument-against-complexity-in-user-interface-design)
  - Implication: Hick's law is weak grounds for cutting nav items. The better-supported reasons for a short nav are lower visual complexity (section 1) and faster scanning.
- **[moderate]** Line length. Dyson & Kipping (1998), *Visible Language*: on screen, about 100 characters per line was read faster than 25, with comprehension unchanged, but readers judged the long lines least easy to read and about 55 characters per line easiest. — [Visible Language article](https://journals.uc.edu/index.php/vl/article/view/5671)
  - Implication: speed and preference diverge. Since the goal is to keep a voluntary reader comfortable, set body text at roughly 55 to 75 characters per line.
- **[moderate]** Font size. Rello, Pielot & Marcos (2016), CHI '16, "Make It Big!": eye-tracking with 92 participants reading Wikipedia-style text at 10 to 26 pt. Objective readability, subjective readability and comprehension improved up to 18 pt; 18 pt and above gave the best objective readability. The authors note the optimum depends on screen size and viewing distance. Read from the authors' slides, not the paper. — [authors' slides](https://www.slideshare.net/slideshow/make-it-big-the-effect-of-font-size-and-line-spacing-on-online-readability-62004998/62004998)
  - Implication: body text of 18 px or larger on desktop is defensible; the common 14 to 16 px default is on the small side.
- **[moderate]** Motion. Burke, Hornof, Nilsen & Gorman (2005), *ACM TOCHI*, "High-Cost Banner Blindness" (and CHI 2004 short paper): both animated and static banners slowed visual search and raised perceived workload; people rarely looked at them directly and could not recall them; animated banners were remembered no better than static ones, and by one summary worse. The paper also notes that it is abrupt onset of a new object, more than motion as such, that captures attention. — [ACM DOI](https://www.doi.org/10.1145/1121112.1121116); [CHI 2004 paper](https://hci.rwth-aachen.de/materials/conferences/CHI2004/2p1139.pdf)
  - Implication: looping background animation, particle effects and auto-playing carousels cost reading speed and are not remembered. Use motion only as feedback to a user action.

### Inferences
- The strongest reason to keep a portfolio sparse is not memory limits or Hick's law but the first-impression evidence on visual complexity (section 1) plus the reading-share evidence (section 3).
- Scroll-triggered entrance animations create repeated abrupt onsets while someone is trying to read, which is the specific attention-capture mechanism Burke et al. describe. Inferred, not directly tested.
- For a developer audience, an interactive demo that the visitor starts is user-initiated and task-relevant, so it does not fall under the banner-distraction findings.

### Gaps
- Contrast: I did not retrieve primary legibility research on text contrast. WCAG 2.x thresholds (4.5:1 for body text) are a standard to follow, but I cannot cite an experimental source from this search.
- I found no peer-reviewed study on modern scroll animations, parallax or page transitions and their effect on comprehension or engagement. The banner studies are from 2004-2005.
- The Rello font-size study used one typeface on desktop monitors; no mobile data found. The Dyson line-length work is from the late 1990s on CRT displays.
- No retrieved study on the optimal number of portfolio projects or navigation items.

## 7. Limits and replication concerns

### Takeaway
The millisecond first-impression findings are the most replicated; the reading-behaviour numbers are old practitioner or vendor figures; and several popular psychology effects used to justify portfolio advice (identifiable victim, choice overload) shrink to about zero in meta-analysis. Nothing here was tested on portfolio sites or on the people who hire developers.

### Cited Findings
- **Ratings, not behaviour.** The 50 ms literature measures appeal ratings of static screenshots, typically by students; Tuch et al. name screenshot stimuli and sample demographics among their limitations, and their Study 1 sample was 59 people, mostly female psychology undergraduates. — [Tuch et al. 2012 PDF](https://static.googleusercontent.com/media/research.google.com/en//pubs/archive/38315.pdf)
- **Aesthetic preference is not universal.** Appeal varies by country, age, gender and education. — [Reinecke & Gajos 2014](https://iis.seas.harvard.edu/papers/reinecke14visual.pdf)
- **The "10 seconds" rule is an interpretation.** The Liu, White & Dumais paper establishes the Weibull fit and negative aging; the 10 s and 30 s thresholds are Nielsen's reading of a chart. — [Microsoft Research](https://www.microsoft.com/en-us/research/publication/understanding-web-browsing-behaviors-through-weibull-analysis-of-dwell-time/); [NN/g](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/)
- **Fold data confound.** NN/g's 57% / 74% figures ignore page length, so they partly reflect short pages and early exits. — [NN/g, "Scrolling and Attention"](https://www.nngroup.com/articles/scrolling-and-attention/)
- **F-pattern is conditional.** It appears on unformatted text with uncommitted readers and is not a universal law of web reading. — [NN/g](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)
- **The "20% of words" figure** rests on 25 users' browsing logs from 2005 plus an assumed reading speed of 250 words per minute. — [NN/g, "How Little Do Users Read?"](https://www.nngroup.com/articles/how-little-do-users-read/)
- **Credibility data are self-report from 2002**, and the 46.1% figure counts comments, not participants. — [Consumer WebWatch report](https://advocacy.consumerreports.org/research/how-do-people-evaluate-a-web-sites-credibility/); [NN/g on limitations](https://www.nngroup.com/articles/prominence-interpretation-theory/)
- **Chartbeat's 55% under 15 seconds** is 2014 vendor data from news sites, published in a magazine essay. — [Time](https://time.com/12933/what-you-think-you-know-about-the-web-is-wrong/)
- **Aesthetic-usability causality is disputed.** — [Monk & Lelos 2007](https://www-users.york.ac.uk/~am1/HOIT07MonkLelos.pdf)
- **Identifiable-victim effect:** r = .05 in meta-analysis, and about zero after bias correction. — [Lee & Feeley](https://pure.skku.edu/en/publications/the-identifiable-victim-effect-a-meta-analytic-review/); [citing article](https://www.cambridge.org/core/product/3DA967642DBCD4E6117CCA104F3D6854/core-reader)
- **Choice overload:** mean effect about zero; moderators disputed. — [Scheibehenne et al. 2010](https://abcwest.cogs.indiana.edu/pmwiki/pdf/scheibehenne.options.2010.pdf)
- **Narrative persuasion is small** (r = .17 to .23) and measured against no message. — [Braddock & Dillard 2016](https://doi.org/10.1080/03637751.2015.1128555)
- **Stories do not always beat statistics;** direction depends on emotional engagement. — [Freling et al. 2020](https://ideas.repec.org/a/eee/jobhdp/v160y2020icp51-67.html)
- **Hick's law and 7 plus or minus 2** are routinely stretched beyond the tasks they were measured on. — [critique of HCI use of Hick's law](https://core.ac.uk/download/362232415.pdf); [Cowan 2001](https://pubmed.ncbi.nlm.nih.gov/11515286/)
- **Humblebragging paper** has a co-author with documented data-integrity problems on other work. — [Many Co-Authors entry](https://manycoauthors.org/gino/43)
- **Impression management inflates interview ratings more than it predicts performance,** so findings about what impresses evaluators are not findings about what evaluators should value, and structured evaluators are less affected. — [Frontiers in Psychology 2017 review](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2017.00201/full)

### Inferences
- Confidence ranking for the report writer. Safest to state plainly: (a) the visual verdict forms in well under a second and favours simple, conventional layouts; (b) most visitors scan and read a minority of words; (c) concise, scannable, factual copy performs better; (d) third-party praise beats self-praise. State with hedges: the 10-second window, fold percentages, narrative benefits, photo benefits. Avoid: identifiable-victim claims, "7 plus or minus 2" nav rules, "more choice always hurts", any "stories are N times more memorable" statistic.
- All implications assume a general web reader. Technical hiring managers are a motivated, expert audience who may read in commitment mode once past the first screen, so the scanning statistics most likely apply to the home page and less to a case study they chose to open.

### Gaps
- No peer-reviewed research was found on developer portfolio sites, on how technical hiring managers read them, or on whether portfolio design affects hiring outcomes at all.
- Sources I named but could not open or verify in this session: the original Lindgaard (2006) text, Hassenzahl & Monk (2010), Green & Brock (2000) full text, the van Laer pooled effect sizes, the Cuddy et al. (2011) chapter, Chernev et al. (2015) effect sizes, the Maier et al. re-analysis itself, Baymard Institute material (none retrieved), and the Many Co-Authors page for the humblebragging paper.
- Several numbers above come from secondary descriptions (flagged inline). They should be checked against the originals before being quoted as exact.
