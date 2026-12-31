import type { ImageMetadata } from 'astro';
import vasukiShot from '../assets/projects/vasuki.webp';
import quantmeshShot from '../assets/projects/quantmesh.webp';
import auraShot from '../assets/projects/aura.webp';

const gh = (repo: string) => `https://github.com/dhanrajgupta2736/${repo}`;

export type LinkKind = 'code' | 'live' | 'proof' | 'post';

export type ProjectLink = { label: string; href: string; kind: LinkKind };

export type FeaturedProject = {
  id: string;
  num: string;
  accent: 'amber' | 'violet' | 'orange' | 'cyan';
  kicker: string;
  title: string;
  tagline: string;
  description: string;
  flow: string[];
  metrics: { value: string; label: string }[];
  stack: string[];
  links: ProjectLink[];
  shot?: { image: ImageMetadata; alt: string; url: string };
};

export const featured: FeaturedProject[] = [
  {
    id: 'vasuki',
    num: '01',
    accent: 'amber',
    kicker: 'Hack-A-Night 2026 · Team Soul Celestia',
    title: 'VASUKI',
    tagline: 'Autonomous security patching that has to prove its fix.',
    description:
      'Five agents take a repository from scan to pull request. RECON maps vulnerabilities with Python AST analysis and pip-audit, PROOF records the test baseline in a non-root Docker sandbox with networking switched off, FORGE drafts a fix with OCI Generative AI and SHIELD re-audits it. HERALD opens a draft PR only when every test passes with zero regressions. I built the FastAPI orchestrator and the Oracle Cloud deployment.',
    flow: ['Recon', 'Proof', 'Forge', 'Shield', 'Proof', 'Herald'],
    metrics: [
      { value: '4 / 4', label: 'benchmark repos fully passing' },
      { value: '0', label: 'regressions introduced' },
      { value: '1m 38s', label: 'scan to verified PR' },
    ],
    stack: ['FastAPI', 'Python 3.11', 'Docker', 'OCI GenAI', 'LangChain', 'Redis', 'React 19'],
    links: [
      { label: 'Code', href: gh('pvg_vasuki'), kind: 'code' },
      { label: 'Live app', href: 'https://vp.dhanrajgupta.xyz', kind: 'live' },
      { label: 'Draft PR #14', href: 'https://github.com/dhanrajgupta2736/vasuki-security-lab/pull/14', kind: 'proof' },
    ],
    shot: {
      image: vasukiShot,
      url: 'vp.dhanrajgupta.xyz',
      alt: 'VASUKI dashboard showing the five-agent collective (Recon, Proof, Forge, Shield) and a repository input with the Docker sandbox ready.',
    },
  },
  {
    id: 'quantmesh',
    num: '02',
    accent: 'violet',
    kicker: "AlgoVerse'26 · Top 35 · Algorand",
    title: 'QuantMesh x402',
    tagline: 'Pay-per-signal DeFi intelligence over HTTP 402.',
    description:
      'An API that replies 402 Payment Required, accepts a USDC micropayment on Algorand, and returns a trading signal fused from five AI agents: FinBERT sentiment, whale flow, technicals, market regime and a fusion engine. Workers are checked before the payment challenge goes out, so a failure returns 502 and costs nothing. Hono gateway on AWS EC2, Next.js 16 front end on Cloudflare Pages.',
    flow: ['POST', '402 challenge', 'USDC on Algorand', 'Verify', 'Signal + receipt'],
    metrics: [
      { value: '$0.007', label: 'per five-agent signal' },
      { value: '$0.002', label: 'FinBERT sentiment only' },
      { value: '$0', label: 'charged if any agent fails' },
    ],
    stack: ['TypeScript', 'Hono', 'Next.js 16', 'Algorand x402', 'FastAPI', 'FinBERT', 'AWS EC2'],
    links: [
      { label: 'Code', href: gh('quantmesh-x402'), kind: 'code' },
      { label: 'Live terminal', href: 'https://qm.dhanrajgupta.xyz', kind: 'live' },
      { label: 'Top 35 certificate', href: 'https://certicraft-frontend.onrender.com/verify/1f14c76f-fc18-4450-a0bb-eea7ffae6787', kind: 'proof' },
    ],
    shot: {
      image: quantmeshShot,
      url: 'qm.dhanrajgupta.xyz',
      alt: 'QuantMesh terminal with the strategy selector (5-agent consensus at $0.007 or FinBERT at $0.002) and five worker agents reporting online.',
    },
  },
  {
    id: 'scanner',
    num: '03',
    accent: 'orange',
    kicker: 'Serverless · AWS ap-south-1',
    title: 'Pump Short Scanner',
    tagline: 'A 24/7 derivatives logger with a $0.00 monthly bill.',
    description:
      "Two scheduled Lambda jobs hunt for parabolic pumps worth researching as shorts. One ranks CoinGecko's top 1,000 coins every 6 hours against four filters; the other logs price, open interest and funding rates from Binance, Bybit and OKX every 4 hours into a private S3 bucket. Its companion CLI, qrp-cloud-controller, automates EC2 provisioning, Git sync and SSH runs for heavier research jobs.",
    flow: ['EventBridge', 'Lambda', 'Exchange APIs', 'S3'],
    metrics: [
      { value: '$0.00', label: 'per month on the free tier' },
      { value: '10', label: 'Lambda runs a day' },
      { value: '28 days', label: 'of forward-test data' },
    ],
    stack: ['Python 3.12', 'AWS Lambda', 'EventBridge', 'S3', 'IAM', 'CloudWatch', 'EC2'],
    links: [
      { label: 'Scanner code', href: gh('pump-short-scanner'), kind: 'code' },
      { label: 'qrp-cloud-controller', href: gh('qrp-cloud-controller'), kind: 'code' },
    ],
  },
  {
    id: 'aura',
    num: '04',
    accent: 'cyan',
    kicker: 'Amazon Developer Hackathon · Alexa+ track',
    title: 'Aura+',
    tagline: 'A streamable-HTTP MCP server that lets Alexa+ act on its own.',
    description:
      'A self-hosted Model Context Protocol server (spec 2025-11-25) that streams JSON-RPC 2.0 over Server-Sent Events and exposes five schema-validated tools: smart-home control, Ring camera triage, energy optimization, calendar sync and a Bedrock reasoner. Amazon Nova Pro and Claude 3.5 Sonnet on Amazon Bedrock plan the actions, and a built-in protocol inspector shows every tool call live.',
    flow: ['Alexa+ portal', 'MCP over SSE', 'Amazon Bedrock', '5 tools'],
    metrics: [
      { value: '5', label: 'schema-validated MCP tools' },
      { value: '2', label: 'Bedrock models' },
      { value: '4', label: 'one-click demo scenarios' },
    ],
    stack: ['Node.js', 'MCP', 'JSON-RPC 2.0', 'SSE', 'Amazon Bedrock', 'React'],
    links: [
      { label: 'Code', href: gh('amzndevchalen'), kind: 'code' },
      { label: 'Devpost', href: 'https://devpost.com/dhanrajgupta2736', kind: 'post' },
    ],
    shot: {
      image: auraShot,
      url: 'aura · localhost:3001',
      alt: 'Aura+ console with the Model Context Protocol inspector listing live smart_home_control, ambient_energy_optimizer and ring_security_triage calls.',
    },
  },
];

export type BuildCategory = 'security' | 'web3' | 'cloud' | 'ai' | 'fullstack';

export const buildCategories: { id: BuildCategory; label: string }[] = [
  { id: 'security', label: 'Security' },
  { id: 'web3', label: 'Web3' },
  { id: 'cloud', label: 'Cloud' },
  { id: 'ai', label: 'AI' },
  { id: 'fullstack', label: 'Full-stack' },
];

export type Build = {
  title: string;
  date: string;
  categories: BuildCategory[];
  summary: string;
  tags: string[];
  links: ProjectLink[];
};

export const builds: Build[] = [
  {
    title: 'VastraDesk POS',
    date: 'Dec 2026',
    categories: ['fullstack', 'cloud'],
    summary:
      'Offline-first billing and inventory for apparel retail: Supabase Postgres with row-level security, atomic PL/pgSQL transactions, an Electron desktop app plus PWA, and a local bridge for 203-DPI thermal tag printing.',
    tags: ['React 19', 'TypeScript', 'Supabase', 'Electron'],
    links: [{ label: 'Code', href: gh('Vastra_Desk'), kind: 'code' }],
  },
  {
    title: 'CredChain',
    date: 'Apr 2026',
    categories: ['web3'],
    summary:
      'Academic credentials issued and verified on Avalanche Fuji. A Solidity contract stores one credential per student ID, and an Express service pulls results from the university portal.',
    tags: ['Solidity', 'Avalanche', 'ethers.js', 'Express'],
    links: [
      { label: 'Live', href: '/credchain-issue', kind: 'live' },
      { label: 'Contract', href: 'https://testnet.snowtrace.io/address/0x8C77a60746699C566Ec94774C920e113816ADE20', kind: 'proof' },
      { label: 'Code', href: gh('credchain-backend'), kind: 'code' },
    ],
  },
  {
    title: 'SecureVault',
    date: '2026',
    categories: ['security', 'web3'],
    summary:
      'A secrets manager that encrypts with AES-256 in the browser, so the server never sees plaintext, and writes an audit trail to Ethereum Sepolia through MetaMask.',
    tags: ['Node.js', 'MySQL', 'AES-256', 'Sepolia'],
    links: [{ label: 'Live', href: '/securevault/', kind: 'live' }],
  },
  {
    title: 'GradeVault',
    date: 'Apr 2026',
    categories: ['fullstack', 'cloud'],
    summary:
      'Role-based marks portal in Java and MySQL: students see CIA-wise results, faculty manage records. Backend on Render, front end on Cloudflare Pages, database on Railway.',
    tags: ['Java', 'MySQL', 'Docker', 'Render'],
    links: [
      { label: 'Live', href: '/GradeVault-index', kind: 'live' },
      { label: 'Code', href: gh('marks-management-system'), kind: 'code' },
    ],
  },
  {
    title: 'ElectionIQ',
    date: 'May 2026',
    categories: ['ai', 'cloud'],
    summary:
      'PromptWars Challenge 2, Top 400. A civic-education assistant with a Gemini chatbot, polling-station finder and quizzes, containerized on Google Cloud Run with Cloud Build.',
    tags: ['Node.js', 'Gemini', 'Cloud Run', 'Docker'],
    links: [{ label: 'Code', href: gh('electioniq'), kind: 'code' }],
  },
  {
    title: 'CelebrAIte PRO',
    date: 'Nov 2026',
    categories: ['ai'],
    summary:
      'PromptWars Challenge 5. An event planner that pairs Gemini with a deterministic fallback engine: 48 passing tests, zero lint warnings and WCAG 2.1 AA accessibility.',
    tags: ['React', 'Gemini', 'Vitest'],
    links: [{ label: 'Code', href: gh('celebraite-event-planner'), kind: 'code' }],
  },
  {
    title: 'AeroShield',
    date: 'Nov 2026',
    categories: ['ai'],
    summary:
      'PromptWars Challenge 6. Air-quality guidance for winter smog built on live Open-Meteo data and Gemini, in strict TypeScript with 24 of 24 tests passing.',
    tags: ['React 19', 'TypeScript', 'Gemini', 'Vitest'],
    links: [{ label: 'Code', href: gh('aeroshield'), kind: 'code' }],
  },
  {
    title: 'Stadium Ops',
    date: 'Jul 2026',
    categories: ['ai'],
    summary:
      'A stadium operations dashboard with a Gemini copilot, live crowd map, emergency protocols and right-to-left language support; 51 of 51 tests passing.',
    tags: ['React', 'Vite', 'Gemini', 'Vitest'],
    links: [{ label: 'Code', href: gh('stadium-ops'), kind: 'code' }],
  },
  {
    title: 'Real state OS',
    date: 'Jul 2026',
    categories: ['ai', 'fullstack'],
    summary:
      'Hack Days Nashik. A real-estate CRM run by four n8n AI agents, where I owned the backend and architecture.',
    tags: ['NestJS', 'Prisma', 'PostgreSQL', 'n8n'],
    links: [{ label: 'Devpost', href: 'https://devpost.com/dhanrajgupta2736', kind: 'post' }],
  },
  {
    title: 'crypto-backtester',
    date: 'Jul 2026',
    categories: ['web3'],
    summary:
      'A Python engine for strategy backtests, walk-forward optimization, regime analysis, stress tests and paper trading.',
    tags: ['Python', 'Quant research'],
    links: [{ label: 'Code', href: gh('crypto-backtester'), kind: 'code' }],
  },
  {
    title: 'CV Car Racing',
    date: 'Sep 2026',
    categories: ['ai'],
    summary: 'An arcade racer you steer with hand gestures, tracked live through OpenCV and MediaPipe.',
    tags: ['Python', 'OpenCV', 'MediaPipe'],
    links: [{ label: 'Code', href: gh('cv_car_racing'), kind: 'code' }],
  },
];
