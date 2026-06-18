import type { RiverItem } from '../types';

// Build an ISO timestamp `daysAgo` days back, anchored at a given local hour.
// Generating relative to "now" keeps today's digest populated whenever the app
// is opened, so the recency fade and "N new" pill always mean something.
function at(daysAgo: number, hour: number, minute = 0): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

let seq = 0;
const id = () => `item-${++seq}`;

// Roughly reverse-chronological already, but River re-sorts defensively.
export const sampleItems: RiverItem[] = [
  // ---- Today ----
  {
    id: id(),
    type: 'podcast',
    summary: 'Where rates go from here — a calm read on the next Fed meeting',
    source: 'Odd Lots',
    url: 'https://example.com/oddlots-rates',
    timestamp: at(0, 7, 40),
  },
  {
    id: id(),
    type: 'article',
    summary: 'Private credit keeps eating the leveraged-loan market',
    source: 'FT Alphaville',
    url: 'https://example.com/ft-private-credit',
    timestamp: at(0, 7, 5),
  },
  {
    id: id(),
    type: 'x_post',
    summary: 'Thread: the three charts that actually matter for Q3 positioning',
    source: '@mebfaber',
    url: 'https://example.com/x-q3-charts',
    timestamp: at(0, 6, 30),
  },
  {
    id: id(),
    type: 'youtube',
    summary: 'A 9-minute explainer on basis trades and why the desk cares',
    source: 'Bloomberg Originals',
    url: 'https://example.com/yt-basis-trade',
    timestamp: at(0, 6, 0),
  },

  // ---- Yesterday ----
  {
    id: id(),
    type: 'substack',
    summary: 'The quiet repricing of duration nobody is talking about',
    source: 'Net Interest',
    url: 'https://example.com/substack-duration',
    timestamp: at(1, 16, 20),
  },
  {
    id: id(),
    type: 'webinar',
    summary: 'Mid-year outlook: positioning across credit and rates',
    source: 'PIMCO Live',
    url: 'https://example.com/webinar-midyear',
    timestamp: at(1, 14, 0),
  },
  {
    id: id(),
    type: 'book',
    summary: 'New chapter notes: "The Price of Time" on the history of interest',
    source: 'Edward Chancellor',
    url: 'https://example.com/book-price-of-time',
    timestamp: at(1, 10, 15),
  },
  {
    id: id(),
    type: 'podcast',
    summary: 'How a multi-strategy fund actually allocates risk day to day',
    source: 'Capital Allocators',
    url: 'https://example.com/podcast-multistrat',
    timestamp: at(1, 8, 45),
  },
  {
    id: id(),
    type: 'article',
    summary: 'Treasury issuance calendar and what it means for liquidity',
    source: 'Reuters',
    url: 'https://example.com/article-issuance',
    timestamp: at(1, 7, 30),
  },

  // ---- 2 days ago ----
  {
    id: id(),
    type: 'youtube',
    summary: 'Walkthrough: reading a CLO tranche waterfall without the jargon',
    source: 'WSJ Markets',
    url: 'https://example.com/yt-clo-waterfall',
    timestamp: at(2, 15, 10),
  },
  {
    id: id(),
    type: 'x_post',
    summary: 'Quick take: why the dollar move is more about JGBs than the Fed',
    source: '@fxmacro',
    url: 'https://example.com/x-dollar-jgb',
    timestamp: at(2, 12, 5),
  },
  {
    id: id(),
    type: 'substack',
    summary: 'A framework for thinking about base rates in private markets',
    source: 'The Diff',
    url: 'https://example.com/substack-base-rates',
    timestamp: at(2, 9, 25),
  },
  {
    id: id(),
    type: 'article',
    summary: 'Insurance balance sheets are quietly reshaping fixed income demand',
    source: 'Bloomberg',
    url: 'https://example.com/article-insurance',
    timestamp: at(2, 8, 0),
  },

  // ---- 3 days ago ----
  {
    id: id(),
    type: 'podcast',
    summary: 'The plumbing of repo markets, explained for allocators',
    source: 'Forward Guidance',
    url: 'https://example.com/podcast-repo',
    timestamp: at(3, 17, 0),
  },
  {
    id: id(),
    type: 'webinar',
    summary: 'Replay: stress-testing portfolios for a higher-for-longer world',
    source: 'BlackRock',
    url: 'https://example.com/webinar-stress',
    timestamp: at(3, 13, 30),
  },
  {
    id: id(),
    type: 'book',
    summary: 'Re-reading "Manias, Panics, and Crashes" — the credit-cycle bits',
    source: 'Kindleberger & Aliber',
    url: 'https://example.com/book-manias',
    timestamp: at(3, 9, 50),
  },
  {
    id: id(),
    type: 'article',
    summary: 'Why money-market fund balances are a tell for risk appetite',
    source: 'FT',
    url: 'https://example.com/article-mmf',
    timestamp: at(3, 8, 20),
  },

  // ---- 4 days ago ----
  {
    id: id(),
    type: 'youtube',
    summary: 'Five minutes on convexity and why hedgers chase it',
    source: 'Koyfin',
    url: 'https://example.com/yt-convexity',
    timestamp: at(4, 14, 0),
  },
  {
    id: id(),
    type: 'x_post',
    summary: 'Chart: real yields vs. equity risk premium, 20-year view',
    source: '@charliebilello',
    url: 'https://example.com/x-real-yields',
    timestamp: at(4, 11, 15),
  },
  {
    id: id(),
    type: 'substack',
    summary: 'The case for boring: why duration laddering is back in style',
    source: 'Klement on Investing',
    url: 'https://example.com/substack-laddering',
    timestamp: at(4, 8, 40),
  },

  // ---- 6 days ago ----
  {
    id: id(),
    type: 'podcast',
    summary: 'An allocator on building a 30-year liability-matched book',
    source: 'Masters in Business',
    url: 'https://example.com/podcast-ldi',
    timestamp: at(6, 16, 0),
  },
  {
    id: id(),
    type: 'article',
    summary: 'Pension funds rotate out of equities — the data behind the move',
    source: 'WSJ',
    url: 'https://example.com/article-pensions',
    timestamp: at(6, 10, 30),
  },
  {
    id: id(),
    type: 'book',
    summary: 'Notes on "Lords of Finance" and central-bank credibility',
    source: 'Liaquat Ahamed',
    url: 'https://example.com/book-lords',
    timestamp: at(6, 9, 0),
  },

  // ---- 9 days ago ----
  {
    id: id(),
    type: 'webinar',
    summary: 'Deep dive: structured credit in a soft-landing scenario',
    source: 'Apollo Academy',
    url: 'https://example.com/webinar-structured',
    timestamp: at(9, 15, 0),
  },
  {
    id: id(),
    type: 'substack',
    summary: 'A long read on the term premium and what revived it',
    source: 'Money Stuff',
    url: 'https://example.com/substack-term-premium',
    timestamp: at(9, 11, 0),
  },
  {
    id: id(),
    type: 'youtube',
    summary: 'Explainer: how swap spreads signal balance-sheet stress',
    source: 'Bloomberg Originals',
    url: 'https://example.com/yt-swap-spreads',
    timestamp: at(9, 9, 20),
  },
];
