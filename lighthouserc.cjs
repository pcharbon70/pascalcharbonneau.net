// Lighthouse CI: runs against the built site in dist/ on every pull request.
// See "Quality checks" in the README.
module.exports = {
  ci: {
    collect: {
      staticDistDir: './dist',
      // 0 removes the default limit of five pages, so every built page is tested.
      maxAutodiscoverUrls: 0,
      // Three runs per page; an assertion passes if the best run passes. A single
      // run is unreliable in CI: the first page loaded in a cold browser has
      // measured 400 ms of main-thread blocking on a page with no JavaScript.
      numberOfRuns: 3,
      settings: {
        // Pages carry noindex until `launched` is true in src/data/site.ts,
        // which fails the "is-crawlable" audit by design. Remove this line at launch.
        skipAudits: ['is-crawlable'],
      },
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.95 }],
        'categories:accessibility': ['error', { minScore: 1 }],
        'categories:best-practices': ['error', { minScore: 0.95 }],
        'categories:seo': ['error', { minScore: 0.95 }],
      },
    },
  },
};
