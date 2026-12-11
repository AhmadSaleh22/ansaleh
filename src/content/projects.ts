export type Project = {
  name: string
  description: string
  url: string
  status?: string
  /** My role. Shown under the project in the Projects list and the Work gallery, and in the TRENDOW line on the home page. */
  role?: string
  /** Slug of a case study in src/content/work. The project then links there and leaves the gallery to the case study. */
  caseStudy?: string
  /** Add this to show the project as a frame in the Work gallery. */
  frame?: {
    title: string
    stack: string
    /** Screenshot in public/work/. 'start' anchors it to the left, 'end' to the right (for Arabic RTL screens). */
    image?: string
    anchor?: 'start' | 'end'
    /** Built-in drawing instead of an image. */
    diagram?: 'jobcopilot' | 'classifier' | 'planning' | 'matching' | 'structure' | 'revenue'
  }
}

const gh = 'https://github.com/AhmadSaleh22/'

export const projects: Project[] = [
  {
    name: 'TRENDOW',
    description: 'Restaurant operating system for MENA: point of sale, kitchen display, stock and cash drawer, in Arabic and English. Team of 3.',
    url: 'https://github.com/AhmedShantti/ros-frontend',
    status: 'In progress',
    role: 'Founder and tech lead',
    caseStudy: 'trendow',
    frame: { title: 'A restaurant operating system, from order to stock', stack: 'Next.js, TypeScript, Zustand', image: '/work/trendow/cover.jpg' },
  },
  {
    name: 'Off Brands',
    description: 'Luxury fashion marketplace with a retail store and a dropshipping platform for merchants, plus checkout, orders and an admin.',
    url: gh + 'full-stack-offbrand',
    caseStudy: 'off-brands',
    frame: { title: 'A luxury fashion store with a dropshipping side', stack: 'Next.js, NestJS, Prisma', image: '/work/off-brands/cover.jpg' },
  },
  {
    name: 'Requirements classifier',
    description: 'Classifies software requirements (90.7% FR/NFR with SVM, 74% across 11 NFR types), flags ambiguous wording and drafts a BRD.',
    url: gh + 'ai-model-system-requirements-analysis',
    frame: { title: 'Teaching a model to read software requirements', stack: 'Python, scikit-learn', diagram: 'classifier' },
  },
  {
    name: 'JobCopilot',
    description: 'Phase 1: event-driven job matching on Pub/Sub and Cloud Run. Phase 2: RAG over CVs (OCR, section-aware chunking, hybrid keyword and vector search, a reranker), evaluated on expected chunks.',
    url: gh + 'job-copilot',
    status: 'In progress',
    frame: { title: 'Job matching over Pub/Sub, then RAG over CVs', stack: 'TypeScript, Python, GCP', diagram: 'jobcopilot' },
  },
]
