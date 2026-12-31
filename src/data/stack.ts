// `icon` accepts a Simple Icons slug ("si:docker"), a Lucide icon name
// ("Cloud") or a custom icon ("custom:linkedin").

export type StackItem = { name: string; icon: string; detail?: string };
export type StackGroup = { id: string; title: string; icon: string; blurb: string; items: StackItem[] };

export const stack: StackGroup[] = [
  {
    id: 'cloud',
    title: 'Cloud & DevSecOps',
    icon: 'CloudCog',
    blurb: 'Where my projects actually run.',
    items: [
      { name: 'AWS', icon: 'Cloud', detail: 'EC2 · Lambda · S3 · EventBridge · Bedrock · IAM' },
      { name: 'Oracle Cloud', icon: 'Server', detail: 'Compute · Generative AI' },
      { name: 'Google Cloud', icon: 'si:googlecloud', detail: 'Cloud Run · Cloud Build' },
      { name: 'Cloudflare', icon: 'si:cloudflare', detail: 'Pages · DNS · proxy' },
      { name: 'Docker', icon: 'si:docker' },
      { name: 'Linux', icon: 'si:linux' },
      { name: 'Git', icon: 'si:git' },
    ],
  },
  {
    id: 'web3',
    title: 'Web3 & security',
    icon: 'ShieldCheck',
    blurb: 'Chains I build on and how I keep things safe.',
    items: [
      { name: 'Algorand · x402', icon: 'si:algorand', detail: 'USDC micropayments · QuantMesh' },
      { name: 'Avalanche', icon: 'Triangle', detail: 'Fuji contract · CredChain' },
      { name: 'Ethereum', icon: 'si:ethereum', detail: 'Sepolia audit trail · SecureVault' },
      { name: 'Solidity', icon: 'si:solidity', detail: '^0.8.20 · CredChain' },
      { name: 'AES-256', icon: 'KeyRound', detail: 'client-side encryption · SecureVault' },
      { name: 'AST & SAST audits', icon: 'ScanSearch', detail: 'AST rules, pip-audit · VASUKI' },
      { name: 'Sandboxed Docker', icon: 'Box', detail: 'non-root, network off · VASUKI' },
      { name: 'Node operations', icon: 'Network', detail: 'Gensyn · 0G · Aztec · Ritual' },
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    icon: 'CodeXml',
    blurb: 'Typed where it matters.',
    items: [
      { name: 'TypeScript', icon: 'si:typescript' },
      { name: 'JavaScript', icon: 'si:javascript' },
      { name: 'Python', icon: 'si:python' },
      { name: 'Java', icon: 'si:openjdk' },
      { name: 'Solidity', icon: 'si:solidity' },
      { name: 'SQL', icon: 'Database' },
      { name: 'C', icon: 'Binary' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & data',
    icon: 'Database',
    blurb: 'APIs, queues and storage.',
    items: [
      { name: 'FastAPI', icon: 'si:fastapi' },
      { name: 'Node.js', icon: 'si:nodedotjs' },
      { name: 'Hono', icon: 'si:hono' },
      { name: 'Express', icon: 'si:express' },
      { name: 'Supabase · RLS', icon: 'si:supabase' },
      { name: 'PostgreSQL', icon: 'si:postgresql' },
      { name: 'MySQL', icon: 'si:mysql' },
      { name: 'Redis', icon: 'si:redis' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & agents',
    icon: 'Bot',
    blurb: 'Agents that call tools, with guardrails.',
    items: [
      { name: 'Model Context Protocol', icon: 'Workflow' },
      { name: 'Amazon Bedrock', icon: 'Cloud' },
      { name: 'OCI Generative AI', icon: 'Server' },
      { name: 'Gemini', icon: 'si:googlegemini' },
      { name: 'LangChain', icon: 'si:langchain' },
      { name: 'Hugging Face', icon: 'si:huggingface' },
      { name: 'n8n', icon: 'si:n8n' },
    ],
  },
  {
    id: 'frontend',
    title: 'Front end',
    icon: 'PanelsTopLeft',
    blurb: 'Interfaces for the systems.',
    items: [
      { name: 'React 19', icon: 'si:react' },
      { name: 'Next.js 16', icon: 'si:nextdotjs' },
      { name: 'Vite', icon: 'si:vite' },
      { name: 'Tailwind CSS', icon: 'si:tailwindcss' },
      { name: 'Vitest', icon: 'si:vitest' },
      { name: 'Electron', icon: 'si:electron' },
      { name: 'PWA', icon: 'si:pwa' },
    ],
  },
];

// Logos for the hero marquee.
export const shippedOn: StackItem[] = [
  { name: 'AWS', icon: 'Cloud' },
  { name: 'Oracle Cloud', icon: 'Server' },
  { name: 'Google Cloud', icon: 'si:googlecloud' },
  { name: 'Cloudflare', icon: 'si:cloudflare' },
  { name: 'Docker', icon: 'si:docker' },
  { name: 'Algorand', icon: 'si:algorand' },
  { name: 'Avalanche', icon: 'Triangle' },
  { name: 'Ethereum', icon: 'si:ethereum' },
  { name: 'FastAPI', icon: 'si:fastapi' },
  { name: 'Hono', icon: 'si:hono' },
  { name: 'Next.js', icon: 'si:nextdotjs' },
  { name: 'Supabase', icon: 'si:supabase' },
  { name: 'Python', icon: 'si:python' },
  { name: 'TypeScript', icon: 'si:typescript' },
  { name: 'Gemini', icon: 'si:googlegemini' },
  { name: 'LangChain', icon: 'si:langchain' },
];
