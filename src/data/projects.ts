type Project = {
  id: string;
  name: string;
  category: string;
  description: string;
  stack: readonly string[];
  status?: string;
  links: {
    repository?: string;
    demo?: string;
  };
};

export const projects: readonly Project[] = [
  {
    id: 'droplink',
    name: 'DropLink',
    category: 'Temporary file sharing',
    description: 'A no-account PC-to-phone file-sharing project designed to start a transfer with a QR code or short code.',
    stack: ['React', 'Vite', 'TypeScript', 'FastAPI'],
    status: 'In progress. The local frontend and API are scaffolded. Transfers, Supabase storage, expiry enforcement, and public deployment are planned.',
    links: { repository: 'https://github.com/iamsaintzeno/DropLink' },
  },
  {
    id: 'document-analyzer',
    name: 'Document Analyzer',
    category: 'Local-first document intelligence',
    description: 'An offline pipeline that extracts text from PDF and TXT files and summarizes it with a locally hosted Llama 3 model.',
    stack: ['Python', 'Ollama', 'Llama 3 (8B)', 'pypdf'],
    links: { repository: 'https://github.com/iamsaintzeno/Document-Analyzer' },
  },
  {
    id: 'campusfix-ai',
    name: 'CampusFix AI',
    category: 'Campus issue reporting',
    description: 'Classifies campus reports by category and priority and provides a dashboard for searching, filtering, and updating their status. Optional Gemini analysis has a local rule-based fallback.',
    stack: ['React 18', 'Vite', 'FastAPI', 'SQLite', 'Gemini (optional)'],
    links: { demo: 'https://campusfix-ai-rose.vercel.app/' },
  },
];
