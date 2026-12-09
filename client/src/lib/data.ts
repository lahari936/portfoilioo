/** Every piece of portfolio content. Edit this file to update the site. */

import bazaar from '../assets/previews/bazaar.jpg';
import lexvault from '../assets/previews/lexvault.jpg';
import vaani from '../assets/previews/vaani.jpg';

import amazonMl from '../assets/amazon-ml.jpg';

const gh = (repo: string) => `https://github.com/lahari936/${repo}`;

export const profile = {
  name: 'Lahari',
  // Keep server/.env CONTACT_TO in sync.
  email: 'lahariraparthi1@gmail.com',
  phone: '+91 9059670363',
  github: 'https://github.com/lahari936',
  linkedin: 'https://www.linkedin.com/in/lahari-raaparthi-605bb9308',
  resumeUrl: 'https://drive.google.com/file/d/1sZVbBcdbgy7tXquesyXoPUBxKoFFRYcV/view?usp=sharing',
  location: 'Hyderabad, India',
};

export const marquee = [
  'Forage AI',
  'Google Gemini',
  'RGES India',
  'Chitralai',
  'Infosys Springboard',
  'E-Cell BVRIT',
];

export const counters = [
  { value: 530, suffix: '+', label: 'DSA problems' },
  { value: 9.01, suffix: '', label: 'CGPA' },
  { value: 200, suffix: '', label: 'Day LeetCode streak' },
];

export const services = [
  {
    title: 'AI/ML Engineer',
    text: 'Training, distilling and evaluating models, then serving them: voice-clone detection, indoor scene understanding, self-hosted LLMs.',
  },
  {
    title: 'Agent Builder',
    text: 'LLM agents with deterministic checks, citations and guards around anything that matters.',
  },
  {
    title: 'Back-End',
    text: 'FastAPI and Node services with REST APIs on PostgreSQL, MongoDB and Docker.',
  },
  {
    title: 'Front-End & Mobile',
    text: 'React, Next.js and Flutter interfaces built from design specs and shipped to users.',
  },
];

export const highlights = [
  { short: 'SIH', tag: 'Smart India Hackathon 2026', title: 'Vaani Kavach voice-clone detector' },
  { short: 'Top 700', image: amazonMl, tag: 'Amazon ML Challenge 2026', title: 'Top 700 finish' },
  { short: 'SBI', tag: 'SBI · GFF 2026', title: 'Sentinel Swarm agent' },
  { short: 'PayPal', tag: 'PayPal AI Hackathon', title: 'Clause-to-Cash' },
  { short: 'GSoC', tag: 'Open Source', title: 'NeutralinoJS contribution & GSoC 2027 prep' },
];

export const certificates = [
  {
    title: 'Privacy & Security in Online Social Media',
    org: 'NPTEL · IIT Hyderabad',
    text: 'Elite + Silver, 77% (July to October 2026).',
  },
  {
    title: 'Neural Networks for CV & NLP',
    org: 'NPTEL · IIT Guwahati',
    text: 'Elite certification.',
  },
  {
    title: 'TinyWorld-Nav',
    org: 'IEEE-style paper',
    text: 'Distilling a DINOv2 teacher into a TinyViT student, including a majority-class collapse found and fixed.',
  },
  {
    title: 'Accsonify',
    org: 'Submitted to ICETSF',
    text: 'Accent detection with Whisper representations and an SVM classifier. Co-authored.',
  },
  {
    title: 'Campus Ambassador',
    org: 'Google Gemini',
    text: 'Sessions and hands-on demos on generative AI tooling, alongside E-Cell core membership.',
  },
];

type Project = {
  title: string;
  category: string;
  stack: string;
  text: string;
  link: string;
  live?: string;
  preview?: string;
};

export const projects: Project[] = [
  {
    title: 'Vaani Kavach',
    category: 'Smart India Hackathon',
    stack: 'PyTorch, AASIST, ONNX Runtime, Next.js',
    text: 'Voice-clone detector: held-out accuracy raised from 56.3% to 99.04% on 2,825 clips from 12 unseen generators, served on CPU.',
    link: gh('vaani-kavach-demo-site'),
    live: 'https://vaani-kavach-demo.vercel.app',
    preview: vaani,
  },
  {
    title: 'Bazaar OS',
    category: 'Voice AI',
    stack: 'JavaScript, Express, Speech',
    text: 'Voice-first business system for street vendors and kirana shops in Telugu, Hindi and English.',
    link: gh('BazaarOS'),
    live: 'https://client-phi-liard-34.vercel.app',
    preview: bazaar,
  },
  {
    title: 'LexVaultAI',
    category: 'Multimodal',
    stack: 'FastAPI, pgvector, Redis, TypeScript',
    text: 'Evidence intelligence platform for Indian litigation.',
    link: gh('LexVaultAI'),
    live: 'https://lex-vault-ai.vercel.app',
    preview: lexvault,
  },
  {
    title: 'Clause-to-Cash',
    category: 'Agents',
    stack: 'Python, PostgreSQL, Docker, PayPal, Gemini',
    text: 'The contract is the policy. Agents extract terms with citations, then invoice and pay only within what you approved.',
    link: gh('clause-to-cash'),
  },
  {
    title: 'ClaimBack',
    category: 'Agents',
    stack: 'Python, LLM, IRDAI guidance',
    text: 'Health claim appeal agent for Indian policyholders. Says whether a rejection is contestable and drafts the escalation pack.',
    link: gh('claim-back'),
  },
  {
    title: 'Jawab',
    category: 'Nebius x NVIDIA Hackathon',
    stack: 'Nemotron, PyMuPDF, Pydantic, Tavily',
    text: 'Turns a GST scrutiny notice and return data into a reviewed, cited reply draft.',
    link: gh('Jawab-GST'),
  },
  {
    title: 'PaperTrail',
    category: 'MCP Server',
    stack: 'Python, MCP, PostgreSQL, pgvector',
    text: 'Ask Alexa+ about household paperwork: warranties, insurance, leases, subscriptions and bills.',
    link: gh('paper-trail'),
  },
  {
    title: 'Routine Guardian',
    category: 'Amazon Developer Hackathon',
    stack: 'Python, Ring events',
    text: 'Tells family when an older relative’s day at home stops looking like their normal day.',
    link: gh('routine-nibus'),
  },
  {
    title: 'UAV Health Management',
    category: 'DRDO Problem Statement',
    stack: 'Python, Google Colab',
    text: 'Fault detection, diagnosis and remaining-useful-life prediction for nine UAV subsystems, on a free CPU runtime.',
    link: gh('DRDO'),
  },
  {
    title: 'Sentinel Swarm',
    category: 'SBI Agentic AI Hackathon',
    stack: 'Multi-agent, Behavioural analytics',
    text: 'Steps in before fraud happens, so first-time and elderly users keep trusting digital banking.',
    link: gh('sentinal-swarm'),
  },
  {
    title: 'TinyWorld-Nav',
    category: 'Research',
    stack: 'DINOv2, TinyViT, YOLOv8, MiDaS',
    text: 'Knowledge distillation for indoor spatial understanding.',
    link: gh('Tinyworld'),
  },
];

export const experience = [
  {
    date: 'Jun 2026 - Present',
    title: 'AI Developer Intern',
    org: 'Forage AI',
    text: 'Replaced a paid decision-model API with self-hosted Kev-27B (94.9% agreement on 19,300 pages), handled 120K-token documents with split-and-combine, and built a validator that returns a JSON verdict.',
  },
  {
    date: 'May 2026 - Present',
    title: 'Campus Ambassador',
    org: 'Google Gemini',
    text: 'Running sessions and hands-on demos around generative AI on campus.',
  },
  {
    date: 'May 2026 - Jun 2026',
    title: 'Machine Learning Engineer Intern',
    org: 'Chitralai',
    text: 'Deep learning and computer vision: benchmarked face detection models for event photography.',
  },
  {
    date: 'Nov 2025 - Mar 2026',
    title: 'Python Stack Intern',
    org: 'Infosys Springboard',
    text: 'Built a crypto risk assessment engine from market data with Python and Pandas.',
  },
  {
    date: 'Aug 2025 - May 2026',
    title: 'Full Stack Developer (Flutter) Intern',
    org: 'RGES India',
    text: 'Built production-ready UI components from design specifications and revised them with design-team feedback.',
  },
  {
    date: 'Aug 2025 - Mar 2026',
    title: 'Member',
    org: 'E-Cell BVRIT',
    text: 'Web application development and entrepreneurship.',
  },
  {
    date: 'Expected 2028',
    title: 'B.Tech CSE (AI & ML)',
    org: 'BVRIT, Narsapur',
    text: 'CGPA 9.01 / 10.',
  },
];

export const skills = [
  'Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'PyTorch', 'ONNX Runtime', 'CrewAI',
  'FastAPI', 'Node.js', 'PostgreSQL', 'MongoDB', 'Docker', 'React', 'Flutter',
];
