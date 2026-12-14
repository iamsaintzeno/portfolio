type Project = {
  id: string;
  name: string;
  category?: string;
  description?: string;
  stack?: readonly string[];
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
    description: 'I’m building DropLink to move files from a computer to a phone without signing in. The idea is to scan a QR code or enter a short code.',
    stack: ['React', 'Vite', 'TypeScript', 'FastAPI', 'Supabase'],
    status: 'In progress. I’m designing uploads to private storage using signed URLs and checking expiry when someone requests a file.',
    links: { repository: 'https://github.com/iamsaintzeno/DropLink' },
  },
  {
    id: 'docuparse-edge',
    name: 'DocuParse Edge',
    category: 'Local-first document intelligence',
    description: 'I built DocuParse Edge to summarize PDFs and text files offline. It picks an extractor for each file type and runs Llama 3 locally, so the documents stay on the computer.',
    stack: ['Python', 'Ollama', 'Llama 3 (8B)', 'pypdf'],
    links: { repository: 'https://github.com/iamsaintzeno/Document-Analyzer' },
  },
  { id: 'loganalyser', name: 'LogAnalyser', links: {} },
];

// Keep the original project record separate from the selected work.
export const campusFix: Project = {
  id: 'campusfix-ai',
  name: 'CampusFix AI',
  category: 'Campus issue reporting',
  description: 'I deployed CampusFix AI on Vercel and Render. It sorts reports into six categories and three priority levels, using local rules if the Gemini API is unavailable.',
  stack: ['Python', 'React 18', 'Vite', 'FastAPI', 'SQLite', 'Gemini API'],
  links: {
    repository: 'https://github.com/iamsaintzeno/campusfix-ai',
    demo: 'https://campusfix-ai-rose.vercel.app/',
  },
};
