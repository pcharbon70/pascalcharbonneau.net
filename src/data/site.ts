// Site-wide content. Text in [square brackets] is a placeholder to replace.

export interface Experience {
  role: string;
  employer: string;
  employerUrl?: string;
  start: string;
  end: string;
  summary: string;
  stack: string[];
}

export const site = {
  name: 'Pascal Charbonneau',
  description: 'Portfolio of Pascal Charbonneau, software developer.',

  // While false, every page carries a noindex tag so placeholder content
  // is not indexed. Set to true once the real content is in.
  launched: false,

  // Hero
  role: '[Target role]',
  claim: '[One provable claim: what you build, for whom, with what result.]',
  proof: '[Proof line: years of experience, domain, named employers.]',

  // Role line shown on the link preview image (public/og.png), used as its
  // text alternative. Keep it in step with scripts/og-image/template.html.
  ogRole: 'Software Developer',

  // About: one short paragraph on how you work and what you are looking for.
  about: ['[How you work, what you are looking for, and what you value in a team.]'],

  // Contact. Leave a value as null to hide its link.
  email: null as string | null,
  links: {
    github: 'https://github.com/pcharbon70' as string | null,
    linkedin: null as string | null,
  },

  // Path to the resume PDF in public/, for example '/resume.pdf'. Null hides the links.
  resume: null as string | null,

  experience: [
    {
      role: '[Role title]',
      employer: '[Employer]',
      start: '[Year]',
      end: '[Year or Present]',
      summary: '[One or two sentences: what you owned, at what scale, with what outcome.]',
      stack: ['[Technology]', '[Technology]'],
    },
  ] as Experience[],
};
