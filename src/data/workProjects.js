export const FOURSEAT_URL = 'https://fourseat.dev/';
export const GITHUB_PROFILE_URL = 'https://github.com/tylrcc';
export const RACKETFIT_URL = 'https://racketfit.vercel.app';

export const FOURSEAT = {
  id: 'fourseat',
  name: 'Fourseat',
  kicker: 'Product',
  title: 'Fourseat',
  url: FOURSEAT_URL,
  logo: '/linkedin/fourseat.png',
  description:
    'A decision workspace for founders: connect your stack, surface cross-source anomalies, and let an AI board debate each signal into one verdict.',
  roles: ['Strategist', 'Finance', 'Tech', 'Contrarian', 'Chair'],
  tech: ['React', 'Node.js', 'LLMs', 'Vercel'],
};

export const RACKETFIT = {
  id: 'racketfit',
  name: 'racketfit',
  kicker: 'Product',
  title: 'Racketfit',
  url: 'https://github.com/tylrcc/racketfit',
  live: RACKETFIT_URL,
  description:
    'Take a short quiz and get a full tennis setup: racket, string, tension, and grip size. 158 rackets and 49 strings.',
  tech: ['JavaScript', 'Python', 'Vercel'],
  stats: [
    { label: 'Rackets', value: '158' },
    { label: 'Strings', value: '49' },
    { label: 'Years', value: '2016–26' },
  ],
};

export const EQUITY_EVALS = {
  id: 'equity-evals',
  name: 'equity-research-evals',
  kicker: 'Research',
  title: 'Equity Research Evals',
  url: 'https://github.com/tylrcc/equity-research-evals',
  description:
    'Graded suite for fundamental equity associate work: human-solved gold answers, deterministic graders, published scores.',
  score: '98.6%',
  cases: '15/15',
  tech: ['Python', 'Evals', 'Finance'],
  tasks: [
    { name: 'Earnings summary', score: '96%' },
    { name: 'Guidance extraction', score: '100%' },
    { name: 'Margin analysis', score: '96%' },
    { name: 'Risk extraction', score: '100%' },
    { name: 'Valuation comps', score: '100%' },
    { name: 'Cash-flow quality', score: '100%' },
    { name: 'Bull / bear thesis', score: '100%' },
    { name: 'Segment breakdown', score: '100%' },
  ],
};

/** Slim open-source row. */
export const PINNED_OPENSOURCE = [
  {
    id: 'tremor-mesh',
    name: 'tremor-mesh',
    title: 'Tremor Mesh',
    url: 'https://github.com/tylrcc/tremor-mesh',
    description:
      'A $15 seismometer in every home — open-source distributed earthquake early-warning mesh (ESP32 + MEMS).',
    language: 'Python',
    stars: 3,
    tech: ['Python', 'ESP32', 'IoT'],
    glyph: 'TM',
  },
  {
    id: 'llmfit',
    name: 'llmfit',
    title: 'LLMfit',
    url: 'https://github.com/tylrcc/llmfit',
    description:
      'Right-size local LLMs for your hardware: what runs, at what quant, how fast.',
    language: 'Python',
    stars: 2,
    tech: ['Python', 'CLI', 'Local LLM'],
    glyph: 'LF',
  },
];

export const CONNECT_LINKS = [
  { label: 'GitHub', handle: '@tylrcc', href: GITHUB_PROFILE_URL },
  { label: 'LinkedIn', handle: 'in/tylerriccardi', href: 'https://www.linkedin.com/in/tylerriccardi/' },
  { label: 'Scholar', handle: 'Google Scholar', href: 'https://scholar.google.com/citations?user=LAJ_11MAAAAJ&hl=en' },
  { label: 'Site', handle: 'fourseat.dev', href: FOURSEAT_URL },
];
