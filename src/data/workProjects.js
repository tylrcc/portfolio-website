export const FOURSEAT_URL = 'https://fourseat.dev/';
export const GITHUB_PROFILE_URL = 'https://github.com/tylrcc';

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

/** Newest research piece — featured beside Fourseat. */
export const EQUITY_EVALS = {
  id: 'equity-evals',
  name: 'equity-research-evals',
  kicker: 'Research',
  title: 'Equity Research Evals',
  url: 'https://github.com/tylrcc/equity-research-evals',
  description:
    'Graded suite for fundamental equity associate work: human-solved gold answers, deterministic graders, published scores. Proof, not claims.',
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

/** Pinned open-source highlights. */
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
      'Right-size local LLMs for your hardware: what runs, at what quant, how fast. Ollama, llama.cpp, MLX, LM Studio, vLLM.',
    language: 'Python',
    stars: 2,
    tech: ['Python', 'CLI', 'Local LLM'],
    glyph: 'LF',
  },
  {
    id: 'tapeline',
    name: 'tapeline',
    title: 'Tapeline',
    url: 'https://github.com/tylrcc/tapeline',
    description:
      'FPGA core that computes live moving averages and VWAP as trades arrive, so trading software does not have to.',
    language: 'Python',
    stars: 0,
    tech: ['Verilog', 'FPGA', 'HFT'],
    glyph: 'TL',
  },
  {
    id: 'hearth',
    name: 'hearth',
    title: 'Hearth',
    url: 'https://github.com/tylrcc/hearth',
    description:
      'Local-LLM terminal tools: redact secrets and PII, search code by meaning — 100% offline.',
    language: 'Python',
    stars: 0,
    tech: ['Python', 'CLI', 'Privacy'],
    glyph: 'HH',
  },
];

/**
 * Everything else worth a look, Finder list.
 * Racketfit stays last per portfolio preference.
 */
export const MORE_PROJECTS = [
  {
    id: 'quantalgo',
    name: 'quantalgo-propfirms',
    title: 'Quant Algo',
    url: 'https://github.com/tylrcc/quantalgo-propfirms',
    description:
      'Prop-firm research stack: walk-forward validation, factor hygiene, CVaR with turnover constraints.',
    language: 'Python',
    stars: 1,
    glyph: '∑',
    kind: 'Quant',
  },
  {
    id: 'glasskin',
    name: 'glasskin',
    title: 'Glasskin',
    url: null,
    live: 'https://glasskin.vercel.app',
    description:
      'Snap a skincare label photo and decode endocrine disruptors, pore-cloggers, allergens, and K-beauty actives.',
    language: 'TypeScript',
    stars: null,
    glyph: 'GK',
    kind: 'Product',
    isPrivate: true,
  },
  {
    id: 'concourse',
    name: 'concourse',
    title: 'Concourse',
    url: 'https://github.com/tylrcc/concourse',
    live: 'https://starcourse.vercel.app',
    description:
      'Operating layer for group hospitality: venue marketplace, benchmarking insights, and a 14-market growth watchlist.',
    language: 'HTML',
    stars: 0,
    glyph: 'CC',
    kind: 'Web app',
  },
  {
    id: 'pebble',
    name: 'pebble',
    title: 'Pebble',
    url: 'https://github.com/tylrcc/pebble',
    description:
      'Personal finance app with budgets, accounts, net worth, and proactive money moves.',
    language: 'TypeScript',
    stars: 0,
    glyph: 'PB',
    kind: 'Web app',
  },
  {
    id: 'racketfit',
    name: 'racketfit',
    title: 'Racketfit',
    url: 'https://github.com/tylrcc/racketfit',
    live: 'https://racketfit.vercel.app',
    description:
      'Quiz → full tennis setup: racket, string, tension, grip. 158 rackets and 49 strings.',
    language: 'JavaScript',
    stars: 1,
    glyph: 'RF',
    kind: 'Web app',
  },
];

export const CONNECT_LINKS = [
  { label: 'GitHub', handle: '@tylrcc', href: GITHUB_PROFILE_URL },
  { label: 'LinkedIn', handle: 'in/tylerriccardi', href: 'https://www.linkedin.com/in/tylerriccardi/' },
  { label: 'Scholar', handle: 'Google Scholar', href: 'https://scholar.google.com/citations?user=LAJ_11MAAAAJ&hl=en' },
  { label: 'Site', handle: 'fourseat.dev', href: FOURSEAT_URL },
];
