// Add new certificates here (newest first). `verify` should be the issuer's
// public verification URL; leave it out if there isn't one.

export type Highlight = {
  value: string;
  title: string;
  issuer: string;
  date: string;
  detail?: string;
  verify?: string;
};

export const highlights: Highlight[] = [
  {
    value: 'Top 35',
    title: "AlgoVerse'26 Web3 Hackathon",
    issuer: 'Algorand × Bharati Vidyapeeth COE, Pune',
    date: 'Aug 2026',
    detail: 'QuantMesh x402',
    verify: 'https://certicraft-frontend.onrender.com/verify/1f14c76f-fc18-4450-a0bb-eea7ffae6787',
  },
  {
    value: 'Top 400',
    title: 'PromptWars Virtual Challenge 2',
    issuer: 'Google for Developers × Hack2Skill',
    date: 'Aug 2026',
    detail: 'ElectionIQ',
    verify: 'https://certificate.hack2skill.com/verify/2026H2S05PWVCHL2-AT00266',
  },
  {
    value: 'Team lead',
    title: 'Smart India Hackathon 2026',
    issuer: 'Internal round nomination, Sandip University',
    date: '2026',
    detail: 'Team BlockSentinel',
  },
  {
    value: '83.16%',
    title: 'TCS iON NQT (IT)',
    issuer: 'Advanced quantitative & reasoning ability',
    date: 'Oct 2026',
    detail: '72.05% overall',
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  note?: string;
  verify?: string;
};

export const certificates: Certificate[] = [
  {
    title: 'NPTEL Elite: Business & Sustainable Development',
    issuer: 'NPTEL · SWAYAM',
    date: 'Sep 2026',
    note: '70%',
  },
  {
    title: 'Getting Started with Cybersecurity',
    issuer: 'IBM SkillsBuild',
    date: 'Aug 2026',
    verify: 'https://www.credly.com/earner/earned/share/06cd0f56-cd2e-4594-a809-90b8fbbdd919',
  },
  {
    title: 'Getting Started with Artificial Intelligence',
    issuer: 'IBM SkillsBuild',
    date: 'Aug 2026',
    verify: 'https://www.credly.com/earner/earned/share/5991fad1-edcd-44ad-b501-d79aec27a95c',
  },
  {
    title: 'Cyber Job Simulation',
    issuer: 'Deloitte Australia · Forage',
    date: 'Jun 2026',
    verify:
      'https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/E9pA6qsdbeyEkp3ti_9PBTqmSxAf6zZTseP_6a3621edfe578220bd835e72_1781933069951_completion_certificate.pdf',
  },
  {
    title: 'Build with AI Bootcamp, Nashik',
    issuer: 'Google for Developers × Hack2Skill',
    date: 'Jun 2026',
    verify: 'https://certificate.hack2skill.com/verify/2026H2S04BWAIBNS-P00128',
  },
  {
    title: 'Introduction to Security Principles in Cloud Computing',
    issuer: 'Google Cloud',
    date: 'Jan 2026',
    verify: 'https://www.skills.google/public_profiles/abc361b8-38a1-4573-87f8-5ba273de7253/badges/21365077',
  },
];
