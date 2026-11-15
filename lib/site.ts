export const site = {
  name: 'Sukhad Sahay',
  title: 'Sukhad Sahay | Full-Stack Developer & Linux SysAdmin',
  description:
    'Sukhad Sahay is a full-stack developer and Linux server administrator building web apps, Python tools, automation, and Minecraft hosting infrastructure. View projects and experience.',
  url: 'https://www.sukhad.online',
  email: 'me@sukhad.online',
  github: 'https://github.com/officialsukhad',
  linkedin: 'https://linkedin.com/in/sukhadsahay',
} as const;

export type Project = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  stack: string[];
  highlights: string[];
  link?: string;
  linkLabel?: string;
  visual: 'media' | 'servers' | 'securex' | 'bot';
  status: string;
};

export const projects: Project[] = [
  {
    id: 'video-platform',
    number: '01',
    title: 'Video Downloader',
    subtitle: 'Making media workflows less complicated.',
    category: 'FULL-STACK / TOOLING',
    description:
      'A browser-based video downloading workflow built with Python and Flask. Designed around format selection and clear progress feedback, with yt-dlp handling media processing.',
    stack: ['Python', 'Flask', 'yt-dlp', 'JavaScript'],
    highlights: [
      'Built a web interface around a Python-powered download flow.',
      'Worked with media format options and download progress handling.',
      'Also published a smaller Python YouTube downloader on GitHub.',
    ],
    link: 'https://github.com/officialsukhad/YTD-python',
    linkLabel: 'Related Python project',
    visual: 'media',
    status: 'BUILT',
  },
  {
    id: 'server-infra',
    number: '02',
    title: 'Game Server Infrastructure',
    subtitle: 'The work behind the uptime.',
    category: 'LINUX / INFRASTRUCTURE',
    description:
      'Minecraft and Linux hosting infrastructure shaped my early systems experience: deploying and administering game servers, configuring panels, plugins, proxy routing and resolving operational issues.',
    stack: ['Linux', 'Pterodactyl', 'Minecraft', 'Networking'],
    highlights: [
      'Operated an independent game-server hosting service using Linux, VPS infrastructure and Pterodactyl.',
      'Administered multiple Minecraft servers, including custom SMP environments and plugin configurations.',
      'Worked on performance tuning, networking, proxy setups and server troubleshooting.',
    ],
    visual: 'servers',
    status: 'HANDS-ON',
  },
  {
    id: 'securex',
    number: '03',
    title: 'SecureX',
    subtitle: 'A small idea, shipped to the edge.',
    category: 'WEB / EXPERIMENT',
    description:
      'An educational text transformation demo deployed to Cloudflare Workers. Explore keyed encoding and decoding in a minimal, fast-loading interface. Not intended for protecting sensitive information.',
    stack: ['JavaScript', 'HTML & CSS', 'Cloudflare Workers'],
    highlights: [
      'Built and published a working interactive demo.',
      'Implemented a custom reversible, key-based text transformation.',
      'Deployed the project on Cloudflare Workers.',
    ],
    link: 'https://securex.sukhad.workers.dev/',
    linkLabel: 'Launch live demo',
    visual: 'securex',
    status: 'LIVE',
  },
  {
    id: 'discord',
    number: '04',
    title: 'Discord Bot System',
    subtitle: 'Automation where people already work.',
    category: 'PYTHON / AUTOMATION',
    description:
      'A Python-based bot project exploring community commands, moderation-oriented tools and integrations with external services, built around modular automation workflows.',
    stack: ['Python', 'discord.py', 'APIs', 'SQLite'],
    highlights: [
      'Worked with event-driven command handlers and bot workflows.',
      'Connected bot functionality to application data and APIs.',
      'Focused on automating repetitive community tasks.',
    ],
    visual: 'bot',
    status: 'BUILT',
  },
];

export const expertise = [
  {
    number: '01',
    title: 'Frontend & product',
    description: 'Interfaces that are clear, responsive and satisfying to use.',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML / CSS'],
  },
  {
    number: '02',
    title: 'Backend & automation',
    description: 'APIs, application logic and tools that do the heavy lifting.',
    skills: ['Python', 'Flask', 'Node.js', 'REST APIs', 'C++', 'MySQL / MongoDB'],
  },
  {
    number: '03',
    title: 'Infrastructure & delivery',
    description: 'From self-managed hosting and game servers to deployments and DNS.',
    skills: ['Linux', 'Pterodactyl', 'Nginx', 'Cloudflare', 'VPS / DNS', 'Networking'],
  },
];
