/**
 * Project feed served by GET /api/projects.
 * Kept in sync with client/src/lib/data.ts - the frontend renders the static
 * copy by default, this endpoint exists for a CMS-lite workflow later.
 */
export type Project = {
  title: string;
  blurb: string;
  details: string;
  tech: string[];
  github: string;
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
    featured: true,
  },
  {
    title: 'LexVaultAI',
    blurb: 'AI legal evidence intelligence platform for Indian litigation.',
    details:
      'Multimodal architecture spanning audio, image, video and text, with cross-modal contradiction detection, chain-of-custody logging and BNS/BSA/BNSS compliance. Built as FastAPI microservices on Celery, Redis and PostgreSQL/pgvector.',
    tech: ['FastAPI', 'Celery', 'Redis', 'pgvector', 'Multimodal'],
    github: 'https://github.com/lahari936',
    featured: true,
  },
  {
    title: 'Financial Agreement Extraction Pipeline',
    blurb: 'Structured data out of dense financial agreement PDFs.',
    details:
      'Legal AI system that extracts structured fields from Investment, Credit, SPA and Security Agreement PDFs through a multi-stage AWS Step Functions pipeline: ingestion, structuring, enrichment, classification, then extraction and validation.',
    tech: ['AWS Step Functions', 'Lambda', 'S3', 'LLM Extraction', 'Python'],
    github: 'https://github.com/lahari936',
    featured: true,
  },
  {
    title: 'TinyWorld-Nav',
    blurb: 'Knowledge distillation for indoor spatial understanding. B.Tech publication.',
    details:
      'Distils DINOv2, Depth Anything V2 and VGGT into a lightweight TinyViT student model for spatial scene understanding and indoor navigation, combined with YOLOv8 detection and MiDaS depth estimation.',
    tech: ['DINOv2', 'Depth Anything V2', 'TinyViT', 'YOLOv8', 'MiDaS'],
    github: 'https://github.com/lahari936',
    featured: true,
  },
  {
    title: 'Sentinel Swarm & Project Saksham',
    blurb: 'Pre-fraud intervention and financial life-event agents.',
    details:
      'Two agents built for the Global Fintech Fest 2026 hackathon hosted by SBI: Sentinel Swarm, an autonomous pre-fraud behavioural intervention agent, and Project Saksham, a financial life-event orchestration agent.',
    tech: ['Multi-Agent', 'Behavioural Analytics', 'FinTech', 'LLM'],
    github: 'https://github.com/lahari936',
  },
  {
    title: 'PilgrimAI',
    blurb: 'Crowd intelligence MVP for large-scale pilgrimage sites.',
    details:
      'Crowd intelligence MVP built for a TTD-themed hackathon: forecasting and surfacing crowd pressure so movement can be managed before it becomes a safety problem.',
    tech: ['Computer Vision', 'Forecasting', 'React', 'Python'],
    github: 'https://github.com/lahari936',
  },
  {
    title: 'Accsonify',
    blurb: 'Whisper and SVM accent detection. Paper submitted to ICETSF.',
    details:
      'Accent detection pipeline pairing Whisper speech representations with an SVM classifier. Co-authored research paper submitted to ICETSF.',
    tech: ['Whisper', 'SVM', 'Speech Processing', 'scikit-learn'],
    github: 'https://github.com/lahari936',
  },
];
