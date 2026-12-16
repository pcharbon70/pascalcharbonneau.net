// Site-wide content. Text in [square brackets] is a placeholder to replace.

export interface Experience {
  role: string;
  employer: string;
  employerUrl?: string;
  start: string;
  end: string;
  summary: string;
  stack: string[];
  /** Slug of a case study in src/content/work/, linked from the entry. */
  caseStudy?: string;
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
      role: 'Software Engineer',
      employer: 'Leco Industries',
      start: '2018',
      end: 'Present',
      summary:
        'Maintain the Sage accounting system and the C# production management systems, and design and build their replacement: a modern production management system with an Elixir back end and a Rust front end.',
      stack: ['Elixir', 'Rust', 'C#', 'Sage'],
    },
    {
      role: 'Software Engineer',
      employer: 'Marinoni Cycles',
      employerUrl: 'https://www.marinonicycles.com',
      start: '2013',
      end: '2017',
      summary:
        'Solo developer of a bespoke accounting system for bicycle manufacturing. Team lead on the B2B portal for distributors: wrote the REST API and designed the architecture of the React site.',
      stack: ['C#', 'ASP.NET Core', 'React'],
      caseStudy: 'marinoni-cycles',
    },
    {
      role: 'Manager',
      employer: 'Family bodega',
      start: '2001',
      end: '2013',
      summary:
        'Put my software career on hold after my mother died, to help my father run the family bodega. Ran purchasing, suppliers, staff scheduling and the books until the business was sold in 2013.',
      stack: [],
    },
    {
      role: 'Senior Software Developer',
      employer: '[Company name in 1993 to 2001, and its link to L3Harris today]',
      start: '1993',
      end: '2001',
      summary:
        'Maintained the financial systems in C, and built internal systems for engineering change orders, project costing, engineering problem tracking and electronic timesheets.',
      stack: ['ANSI C', 'Visual FoxPro', 'Outlook VBA'],
      caseStudy: 'l3harris',
    },
    {
      role: 'Junior Software Developer',
      employer: 'Leco Industries',
      start: '1989',
      end: '1995',
      summary:
        'Maintained the accounting system and developed the production management system in xBase. Administered the Unix systems.',
      stack: ['xBase', 'Unix'],
    },
  ] as Experience[],
};

// Labels for the `kind` field of case studies.
export const workKinds = {
  'open-source': 'Open source',
  professional: 'Professional',
} as const;
