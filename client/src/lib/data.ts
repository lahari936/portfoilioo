/**
 * Single source of truth for every piece of portfolio content.
 * Editing this file is all that is needed to update the site copy.
 */

export const profile = {
  name: 'Lahari',
  tagline: 'AI/ML Engineer & Builder — B.Tech CSE (AI & ML), BVRIT',
  shortBio: 'I build multi-agent AI systems and ship them on real cloud infrastructure.',
  // NOTE: change this in one place and keep server/.env CONTACT_TO in sync.
  email: 'lahariraparthi1@gmail.com',
  phone: '+91 9059670363',
  phoneHref: 'tel:+919059670363',
  github: 'https://github.com/lahari936',
  githubHandle: 'github.com/lahari936',
  // TODO: replace with the real LinkedIn profile URL.
  linkedin: 'https://www.linkedin.com/in/lahari-raaparthi/',
  // Hosted resume (Google Docs). External link, so it opens in a new tab
  // rather than using the download attribute, which only works same-origin.
  resumeUrl:
    'https://docs.google.com/document/d/1coMMVOfYLhGC9FIBMS7hrsdWdlsYF4sy/edit?usp=sharing&ouid=114871330547321330775&rtpof=true&sd=true',
  location: 'Hyderabad, India',
} as const;

/** Phrases cycled by the hero typing effect. */
export const typedPhrases = [
  'AI/ML Engineer',
  'Multi-Agent Systems Builder',
  'GenAI Explorer',
];

/** Three headline numbers shown under the hero CTAs. */
export const heroStats = [
  { label: 'CGPA', value: '9.01' },
  { label: 'Projects', value: '7+' },
  { label: 'LeetCode', value: '200d' },
];

/** Keyword strip that scrolls slowly along the bottom of the hero. */
export const marqueeItems = [
  'Multi-Agent Systems',
  'Large Language Models',
  'Computer Vision',
  'AWS Infrastructure',
  'Knowledge Distillation',
  'Kubernetes',
  'Prompt Engineering',
  'Vector Retrieval',
];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export const about = {
  paragraphs: [
    'I am a B.Tech CSE (AI & ML) student at BVRIT Narsapur, holding a CGPA of 9.01. Most of my time goes into building systems where several models have to cooperate, and then making sure they survive contact with production.',
    'Right now I am an AI Developer Intern at Forage AI, building multi-agent systems on the Omnigen platform with full ownership of the AWS infrastructure behind them: S3, Lambda, EC2, ECS, RDS/PostgreSQL and Kubernetes.',
    'Outside of that I am a Google Gemini Student Campus Ambassador and a Core Member of E-Cell BVRIT, where I spend a fair amount of time convincing people that the interesting part of AI is the engineering around it.',
  ],
  highlights: [
    { label: 'CGPA', value: '9.01' },
    { label: 'Degree', value: 'B.Tech CSE (AI & ML)' },
    { label: 'College', value: 'BVRIT Narsapur' },
    { label: 'Current', value: 'AI Developer Intern' },
  ],
};

export type Skill = { name: string; level: number };
export type SkillGroup = {
  title: string;
  blurb: string;
  icon: 'brain' | 'cloud' | 'code' | 'sparkles';
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: 'AI/ML & GenAI',
    blurb: 'Models, agents, and everything that makes them behave.',
    icon: 'brain',
    skills: [
      { name: 'Machine Learning', level: 92 },
      { name: 'LLMs', level: 90 },
      { name: 'Multi-Agent Systems', level: 88 },
      { name: 'Knowledge Distillation', level: 82 },
      { name: 'Computer Vision (YuNet / SCRFD / RetinaFace / ArcFace)', level: 86 },
    ],
  },
  {
    title: 'Cloud & AWS',
    blurb: 'Where the agents actually live.',
    icon: 'cloud',
    skills: [
      { name: 'S3 & Lambda', level: 90 },
      { name: 'EC2 & ECS', level: 85 },
      { name: 'RDS / PostgreSQL', level: 84 },
      { name: 'Kubernetes', level: 78 },
      { name: 'Step Functions', level: 86 },
    ],
  },
  {
    title: 'Web Dev',
    blurb: 'Interfaces for the things above.',
    icon: 'code',
    skills: [
      { name: 'React (frontend)', level: 88 },
      { name: 'Node.js (backend)', level: 84 },
      { name: 'Flutter', level: 76 },
    ],
  },
  {
    title: 'Other',
    blurb: 'Habits that keep the rest sharp.',
    icon: 'sparkles',
    skills: [
      { name: 'Competitive Programming', level: 85 },
      { name: 'Prompt Engineering', level: 90 },
    ],
  },
];

export type Experience = {
  role: string;
  org: string;
  period: string;
  current?: boolean;
  points: string[];
  tags: string[];
};

export const experiences: Experience[] = [
  {
    role: 'AI Developer Intern',
    org: 'Forage AI',
    period: 'Present',
    current: true,
    points: [
      'Build multi-agent systems on the Omnigen platform, coordinating specialised agents across long-running document and data workflows.',
      'Own the AWS infrastructure end to end: S3, Lambda, EC2, ECS, RDS/PostgreSQL and Kubernetes, from provisioning through deployment and monitoring.',
    ],
    tags: ['Multi-Agent', 'Omnigen', 'AWS', 'Kubernetes', 'PostgreSQL'],
  },
  {
    role: 'Student Campus Ambassador',
    org: 'Google Gemini',
    period: 'Present',
    current: true,
    points: [
      'Represent the Gemini program on campus, running sessions and hands-on demos around generative AI tooling.',
    ],
    tags: ['GenAI', 'Community', 'Gemini'],
  },
  {
    role: 'Computer Vision Intern',
    org: 'Chitralai',
    period: 'Past',
    points: [
      'Benchmarked face detection models for event photography workloads, comparing accuracy and latency across detector families.',
    ],
    tags: ['Computer Vision', 'Face Detection', 'Benchmarking'],
  },
  {
    role: 'Machine Learning Intern',
    org: 'Infosys Springboard',
    period: 'Past',
    points: [
      'Worked on cryptocurrency volatility and risk analysis, modelling price behaviour and building risk indicators from market data.',
    ],
    tags: ['Time Series', 'Risk Analysis', 'Python'],
  },
  {
    role: 'Flutter Developer Intern (Paid)',
    org: 'RGES India',
    period: 'Past',
    points: [
      'Built cross-platform mobile interfaces in Flutter, delivering production screens against client requirements.',
    ],
    tags: ['Flutter', 'Dart', 'Mobile'],
  },
];

export type Project = {
  title: string;
  blurb: string;
  details: string;
  tech: string[];
  github: string;
  accent: 'blush' | 'lavender' | 'rose';
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: 'Citralai',
    blurb: 'Face detection and retrieval for event photography, at production scale.',
    details:
      'Started as a benchmarking study of YuNet and SCRFD, then grew into a full production pipeline: RetinaFace for detection, ArcFace embeddings, DBSCAN clustering for identity grouping, and Qdrant for vector retrieval across large event galleries.',
    tech: ['RetinaFace', 'ArcFace', 'DBSCAN', 'Qdrant', 'Python'],
    github: 'https://github.com/lahari936',
    accent: 'blush',
    featured: true,
  },
  {
    title: 'LexVaultAI',
    blurb: 'AI legal evidence intelligence platform for Indian litigation.',
    details:
      'Multimodal architecture spanning audio, image, video and text, with cross-modal contradiction detection, chain-of-custody logging and BNS/BSA/BNSS compliance. Built as FastAPI microservices on Celery, Redis and PostgreSQL/pgvector.',
    tech: ['FastAPI', 'Celery', 'Redis', 'pgvector', 'Multimodal'],
    github: 'https://github.com/lahari936',
    accent: 'lavender',
    featured: true,
  },
  {
    title: 'Financial Agreement Extraction Pipeline',
    blurb: 'Structured data out of dense financial agreement PDFs.',
    details:
      'Legal AI system that extracts structured fields from Investment, Credit, SPA and Security Agreement PDFs through a multi-stage AWS Step Functions pipeline: ingestion, structuring, enrichment, classification, then extraction and validation.',
    tech: ['AWS Step Functions', 'Lambda', 'S3', 'LLM Extraction', 'Python'],
    github: 'https://github.com/lahari936',
    accent: 'rose',
    featured: true,
  },
  {
    title: 'TinyWorld-Nav',
    blurb: 'Knowledge distillation for indoor spatial understanding. B.Tech publication.',
    details:
      'Distils DINOv2, Depth Anything V2 and VGGT into a lightweight TinyViT student model for spatial scene understanding and indoor navigation, combined with YOLOv8 detection and MiDaS depth estimation.',
    tech: ['DINOv2', 'Depth Anything V2', 'TinyViT', 'YOLOv8', 'MiDaS'],
    github: 'https://github.com/lahari936',
    accent: 'lavender',
    featured: true,
  },
  {
    title: 'Sentinel Swarm & Project Saksham',
    blurb: 'Pre-fraud intervention and financial life-event agents.',
    details:
      'Two agents built for the Global Fintech Fest 2026 hackathon hosted by SBI: Sentinel Swarm, an autonomous pre-fraud behavioural intervention agent, and Project Saksham, a financial life-event orchestration agent.',
    tech: ['Multi-Agent', 'Behavioural Analytics', 'FinTech', 'LLM'],
    github: 'https://github.com/lahari936',
    accent: 'blush',
  },
  {
    title: 'PilgrimAI',
    blurb: 'Crowd intelligence MVP for large-scale pilgrimage sites.',
    details:
      'Crowd intelligence MVP built for a TTD-themed hackathon: forecasting and surfacing crowd pressure so movement can be managed before it becomes a safety problem.',
    tech: ['Computer Vision', 'Forecasting', 'React', 'Python'],
    github: 'https://github.com/lahari936',
    accent: 'rose',
  },
  {
    title: 'Accsonify',
    blurb: 'Whisper and SVM accent detection. Paper submitted to ICETSF.',
    details:
      'Accent detection pipeline pairing Whisper speech representations with an SVM classifier. Co-authored research paper submitted to ICETSF.',
    tech: ['Whisper', 'SVM', 'Speech Processing', 'scikit-learn'],
    github: 'https://github.com/lahari936',
    accent: 'lavender',
  },
];

export type Achievement = {
  title: string;
  org: string;
  description: string;
  icon: 'award' | 'flame' | 'target';
};

export const achievements: Achievement[] = [
  {
    title: 'NPTEL Elite Certification',
    org: 'IIT Guwahati',
    description:
      'Neural Networks for Computer Vision and Natural Language Processing, Elite grade.',
    icon: 'award',
  },
  {
    title: '200-Day LeetCode Streak',
    org: 'LeetCode',
    description:
      'Two hundred consecutive days of problem solving. Data structures and algorithms as a daily habit, not a cram session.',
    icon: 'flame',
  },
  {
    title: 'GSoC 2027 Preparation',
    org: 'Google Summer of Code',
    description: 'Preparing a contribution track towards Project Mesa, agent-based modelling in Python.',
    icon: 'target',
  },
];
