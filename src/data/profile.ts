// Single source of truth for personal details. Edit here; every page updates.

export const profile = {
  name: 'Dhanraj Gupta',
  role: 'Cloud Security & Web3 Infrastructure',
  site: 'https://dhanrajgupta.xyz',
  email: 'dhanrajgupta2736@gmail.com',
  resume: '/Dhanraj_Gupta_Resume.pdf',
  formEndpoint: 'https://formspree.io/f/xqegwbar',
  location: 'Nashik, Maharashtra, India',
  timezone: 'IST (UTC+5:30)',
  availability: 'Open to remote internships & Web3 roles',
  availabilityWhen: 'for 2027',
  description:
    'Dhanraj Gupta builds cloud security automation, on-chain payment rails and serverless pipelines. B.Tech CSE (Cloud Technology & InfoSec) student in Nashik, India, and blockchain node operator since 2024.',
  education: {
    school: 'Sandip University, Nashik',
    degree: 'B.Tech CSE · Cloud Technology & Information Security',
    years: '2024 – 2028',
    cgpa: '8.1',
  },
};

// The "Now" card in the About section. Update it when your situation changes.
export const now = {
  label: 'January 2027',
  items: [
    {
      icon: 'Search',
      text: 'Looking for remote internships and roles for 2027 in cloud security, backend and Web3 infrastructure, plus Web3 community and ecosystem work.',
    },
    { icon: 'Server', text: 'Running testnet and AI-compute nodes on Linux VPSs.' },
    { icon: 'GraduationCap', text: 'Starting semester 6 of my B.Tech at Sandip University.' },
  ],
};

export type Social = {
  id: string;
  label: string;
  handle: string;
  icon: string;
  url?: string;
};

export const socials: Social[] = [
  { id: 'github', label: 'GitHub', handle: 'dhanrajgupta2736', icon: 'si:github', url: 'https://github.com/dhanrajgupta2736' },
  { id: 'linkedin', label: 'LinkedIn', handle: 'in/dhanraj-gupta', icon: 'custom:linkedin', url: 'https://www.linkedin.com/in/dhanraj-gupta-89b0b1375/' },
  { id: 'x', label: 'X', handle: '@0101BTC', icon: 'si:x', url: 'https://x.com/0101BTC' },
  { id: 'telegram', label: 'Telegram', handle: '@Dhanrajguptaa', icon: 'si:telegram', url: 'https://t.me/Dhanrajguptaa' },
  { id: 'devpost', label: 'Devpost', handle: 'dhanrajgupta2736', icon: 'si:devpost', url: 'https://devpost.com/dhanrajgupta2736' },
  // Discord profile URLs need a numeric user ID, so the username is shown with a copy button instead.
  { id: 'discord', label: 'Discord', handle: 'holdusdt.bnb', icon: 'si:discord' },
];

export const socialById = (id: string): Social => {
  const found = socials.find((s) => s.id === id);
  if (!found) throw new Error(`Unknown social: ${id}`);
  return found;
};
