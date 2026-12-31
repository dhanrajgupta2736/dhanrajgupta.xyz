// Newest first, like a block explorer. Add a block at the top when something ships.

export type Block = {
  height: number;
  date: string;
  title: string;
  detail: string;
  href?: string;
  kind?: 'genesis' | 'award';
};

export const blocks: Block[] = [
  { height: 13, date: 'Dec 2026', title: 'VastraDesk POS', detail: 'Offline-first retail POS on Supabase, Electron and a PWA.', href: '#projects' },
  { height: 12, date: 'Nov 2026', title: 'PromptWars 5 & 6', detail: 'CelebrAIte PRO and AeroShield, both shipped with full test suites.', href: '#projects' },
  { height: 11, date: 'Oct 2026', title: 'TCS iON NQT', detail: '83.16% in advanced quant & reasoning, 72.05% overall.', href: '#credentials' },
  { height: 10, date: 'Oct 2026', title: 'Amazon Developer Hackathon', detail: 'Aura+: a streamable-HTTP MCP server on Amazon Bedrock.', href: '#aura' },
  { height: 9, date: 'Oct 2026', title: 'Hack-A-Night · VASUKI', detail: 'Verified draft PRs on four vulnerable benchmark repos.', href: '#vasuki' },
  { height: 8, date: 'Aug 2026', title: 'Scanner goes 24/7', detail: 'Lambda, EventBridge and S3; 28-day forward test from Aug 23.', href: '#scanner' },
  { height: 7, date: 'Aug 2026', title: "AlgoVerse'26 · Top 35", detail: 'QuantMesh x402 on Algorand.', href: '#quantmesh', kind: 'award' },
  { height: 6, date: 'Jul 2026', title: 'Hack Days Nashik', detail: 'Real state OS: backend and architecture for four n8n agents.' },
  { height: 5, date: 'Jun 2026', title: 'Cyber & AI groundwork', detail: "Deloitte's cyber job simulation and Google's Build with AI bootcamp." },
  { height: 4, date: 'May 2026', title: 'PromptWars 2 · Top 400', detail: 'ElectionIQ on Google Cloud Run.', kind: 'award' },
  { height: 3, date: 'Apr 2026', title: 'CredChain', detail: 'University hackathon: credentials on Avalanche Fuji.' },
  { height: 2, date: '2024', title: 'Node operator', detail: 'Started running validator and AI-compute nodes on Linux VPSs.', href: '#crypto' },
  { height: 1, date: 'Aug 2024', title: 'B.Tech CSE begins', detail: 'Sandip University, Nashik: Cloud Technology & Information Security.' },
  { height: 0, date: '2020', title: 'Into crypto', detail: 'BTC and ETH, spot and derivatives trading, testnets and airdrops.', kind: 'genesis' },
];
