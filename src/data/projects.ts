import dropLink from '../assets/projects/droplink.png';
import documentAnalyzer from '../assets/projects/document-analyzer.svg';
import campusFix from '../assets/projects/campusfix-ai.png';

export type CaseStudy = {
  id: string;
  name: string;
  category: string;
  description: string;
  stack: readonly string[];
  links: { repository: string; demo?: string };
  summary: string;
  status: string;
  image: string;
  imageAlt: string;
  caption: string;
  problem: string;
  solution: string;
  cardSolution: string;
  flowTitle: string;
  flow: readonly [stage: string, detail: string][];
  decisions: readonly [title: string, explanation: string][];
  lesson: string;
  next: string;
};

export const projects: readonly CaseStudy[] = [
  {
    id: 'droplink',
    name: 'DropLink',
    summary: 'A prototype for sharing files between devices with a temporary code.',
    category: 'Temporary file sharing',
    status: 'Local prototype',
    description: 'I’m building a way to send files from a computer to a phone with a QR code or a short code. The main engineering question is when access should end, even if a file still exists.',
    stack: ['React', 'TypeScript', 'Vite', 'FastAPI', 'PostgreSQL', 'Supabase Storage'],
    links: { repository: 'https://github.com/iamsaintzeno/DropLink' },
    image: dropLink,
    imageAlt: 'DropLink sender with a file picker and remaining transfer capacity',
    caption: 'Local sender prototype. The files stay on the device during this preview.',
    problem: 'Sending a file to myself through a chat leaves a copy behind. I wanted a handoff that works across networks, requires no account and expires without either person remembering to delete it.',
    cardSolution: 'I built a React prototype that checks file limits and previews both sides of a transfer. The storage and cleanup code still needs to be connected to the interface.',
    solution: 'The React prototype checks the selection against a 10-file, 50 MiB total limit and previews sender and receiver states. FastAPI exposes a health check. I built the database operations, signing helpers and cleanup worker separately. Transfer routes do not connect the two sides yet.',
    flowTitle: 'Planned transfer lifecycle',
    flow: [
      ['Select', 'The sender chooses files. FastAPI would create a pending transfer and item records.'],
      ['Upload', 'The browser would send bytes directly to private storage using signed upload URLs.'],
      ['Activate', 'After verification, the API would activate the transfer and issue a share code.'],
      ['Retrieve', 'The receiver presents the code. The API would check access before permitting a download.'],
    ],
    decisions: [
      ['Metadata and file bytes', 'PostgreSQL tracks transfer state, code claims, item metadata and cleanup jobs. Supabase Storage holds the objects. Direct uploads keep large request bodies out of FastAPI, but the server still needs to verify the objects before making a code usable.'],
      ['Access without accounts', 'The design treats a share code as a temporary credential. The download experiments check for an active claim, an active and unexpired transfer, and an item belonging to it. A signed URL can remain usable after a database change, so its lifetime matters.'],
      ['Expiry and deletion', 'The cleanup worker claims jobs with row locks that skip work another worker holds. A renewable lease identifies the current owner. It checks that each object is gone, records failures for retry and schedules a later pass to catch late uploads.'],
      ['Concurrent downloads', 'A download counter exists in the schema. The main API has no enforced download quota. For a last remaining download, two requests could both see availability. I would reserve the slot atomically and define when a failed transfer returns it.'],
      ['Download experiments', 'Candidate A redirects to a signed object URL. Candidate B streams through the API in bounded chunks, trading control over the response for server bandwidth. A separate third experiment explores browser-side retrieval with signed authorization. None is a production route, and the local mock tests establish no hosted performance winner.'],
    ],
    lesson: 'A signed upload can finish after cleanup starts. That taught me to check access and deletion separately. Can anyone still request the file? Has storage actually removed it?',
    next: 'Connect the transfer endpoints, verify the migrations and storage behavior in an isolated environment, then test expiry during uploads and simultaneous downloads before choosing a delivery path.',
  },
  {
    id: 'document-analyzer',
    name: 'Document Analyzer',
    summary: 'Local résumé summaries with Python and Llama 3.',
    category: 'Local document analysis',
    status: 'Python command line',
    description: 'I built a local résumé reader that extracts PDF text and streams a short skills and project summary from Llama 3 through Ollama.',
    stack: ['Python', 'pypdf', 'Ollama', 'Llama 3'],
    links: { repository: 'https://github.com/iamsaintzeno/Document-Analyzer' },
    image: documentAnalyzer,
    imageAlt: 'Workflow illustration showing PDF input, text extraction, Llama 3 inference via Ollama and streamed output',
    caption: 'Workflow illustration. The Python script extracts PDF text with pypdf and streams the response from Llama 3 through Ollama.',
    problem: 'A résumé contains contact details and work history. I wanted to ask specific questions about one without uploading its contents to a hosted model.',
    cardSolution: 'My Python script extracts résumé text with pypdf and sends it to Llama 3 locally through Ollama. The summary appears as the model writes it.',
    solution: 'The DocumentAnalyzer class has separate PDF and UTF-8 text readers. The current script selects a fixed résumé PDF, asks for three technical strengths and a two-sentence project summary, and prints the response as it arrives.',
    flowTitle: 'From a PDF to terminal output',
    flow: [
      ['Read', 'The script passes a PDF path to DocumentAnalyzer.'],
      ['Extract', 'pypdf reads each page and appends its text to a single string.'],
      ['Prompt', 'Python combines the résumé text with two focused questions.'],
      ['Stream', 'The local Ollama service runs Llama 3 and returns chunks to the terminal.'],
    ],
    decisions: [
      ['Why separate the readers?', 'A text file can be decoded directly. A PDF needs a page reader. Keeping both methods on one class gives the prompt a common text input. The entry script still calls the PDF method explicitly.'],
      ['Local inference', 'Ollama lets the model run on the same machine. The Python client communicates with a local service, which needs a running model and enough memory. Streaming lets the reader see the first words before the response finishes.'],
      ['Where extraction fails', 'The pipeline sends the full extracted string in one prompt. A scanned page without a text layer needs OCR, and long inputs can exceed the model context. The current script reports errors but can continue with incomplete text.'],
    ],
    lesson: 'A fluent answer can hide a missing page. I would check what the reader extracted before judging the quality of the summary.',
    next: 'Accept a file path at the command line, dispatch by file type and stop on empty extraction. Then test scanned documents and split long inputs into page ranges with source references.',
  },
  {
    id: 'campusfix-ai',
    name: 'CampusFix AI',
    summary: 'A dashboard for triaging campus maintenance reports.',
    category: 'Campus maintenance',
    status: 'Full-stack application',
    description: 'Students report a problem and its location. Facilities staff get a searchable queue with a short summary, a category and a priority for each report.',
    stack: ['React', 'Vite', 'Python', 'FastAPI', 'Pydantic', 'SQLite', 'Gemini API'],
    links: {
      repository: 'https://github.com/iamsaintzeno/campusfix-ai',
      demo: 'https://campusfix-ai-rose.vercel.app/',
    },
    image: campusFix,
    imageAlt: 'CampusFix AI issue dashboard showing sample reports, priority filters and status controls',
    caption: 'Local dashboard with the four fictional reports included in the project.',
    problem: 'A broken fan and a leaking pipe can arrive in the same group chat. Someone has to find the room number, decide which issue needs attention first and remember whether anyone fixed it.',
    cardSolution: 'I built a form and a dashboard for prioritizing, resolving and reopening reports. A local classifier handles reports when Gemini is unavailable.',
    solution: 'I built a reporting form and a dashboard where staff can filter by status or priority, search reports, resolve issues and reopen them. I added a local classifier so reporting still works without Gemini, and deployed the frontend on Vercel and the API on Render.',
    flowTitle: 'From report to resolution',
    flow: [
      ['Report', 'A student enters a title, description and location in the React form.'],
      ['Validate', 'FastAPI uses Pydantic to trim input and reject missing or blank fields.'],
      ['Classify', 'Gemini or local rules produce a summary, one of six categories and one of three priorities.'],
      ['Track', 'SQLite stores the report and its analysis. The dashboard reads totals and updates issue status.'],
    ],
    decisions: [
      ['Optional AI', 'When configured, the server requests a structured analysis from Gemini. Without a key or after a failed request, it checks keywords and urgency cues. Both paths return the same fields to the dashboard.'],
      ['Context matters', 'The local rules look for outage wording and scope before treating a network problem as a widespread interruption. That makes decisions easier to inspect, but unfamiliar phrasing can still lead to the wrong priority.'],
      ['Persistence', 'SQLite keeps setup small. Write-ahead logging lets readers continue while a write is in progress. A separate marker records whether the sample reports were inserted, so clearing the queue does not bring them back on restart.'],
    ],
    lesson: 'The most useful design decision was giving the model and the fallback the same output format. I could change how reports were classified without rewriting the dashboard.',
    next: 'Let staff correct a suggested priority and record why it changed. I would also compare both classifiers on ambiguous reports before relying on automated triage.',
  },
];
