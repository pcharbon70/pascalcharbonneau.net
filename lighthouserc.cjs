// Lighthouse CI: runs against the built site in dist/ on every pull request.
// See "Quality checks" in the README.
module.exports = {
  ci: {
    collect: {
      staticDistDir: './dist',
      // 0 removes the default limit of five pages, so every built page is tested.
      maxAutodiscoverUrls: 0,
      numberOfRuns: 1,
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
