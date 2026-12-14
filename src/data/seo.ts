import { profile } from './profile.ts';

const { fullName, links } = profile;
export const pages = {
  '/': {
    title: `${fullName} | Engineering Portfolio`,
    description: 'Explore Rushikesh Surose’s applied AI and backend engineering projects, technical toolkit and experience as a Computer Engineering student in Pune.',
  },
  '/resume': {
    title: `Resume | ${fullName}`,
    description: `View and download ${fullName}’s ${profile.resumeDate} engineering resume, including education, experience, technical skills and projects.`,
  },
  '/projects/droplink': {
    title: `DropLink | ${fullName}`,
    description: 'A temporary file-sharing prototype. Explore the React interface, access limits, storage design and remaining integration work.',
  },
  '/projects/document-analyzer': {
    title: `Document Analyzer | ${fullName}`,
    description: 'How a Python script extracts résumé text from a PDF and uses Llama 3 through Ollama to stream a local summary.',
  },
  '/projects/campusfix-ai': {
    title: `CampusFix AI | ${fullName}`,
    description: 'A campus maintenance reporting dashboard with priority filters, issue tracking and a local fallback for AI classification.',
  },
};

export function metadata(path: string) {
  const page = Object.hasOwn(pages, path) ? pages[path as keyof typeof pages] : undefined;
  const canonical = new URL(path, links.portfolio).href;
  const image = new URL('/social-preview.png', links.portfolio).href;
  const alt = `Illustrated portrait of ${fullName} beside his applied AI and backend engineering portfolio title`;
  const title = page?.title ?? `Page not found | ${fullName}`;
  const description = page?.description ?? 'This page is unavailable.';
  return {
    title,
    canonical,
    tags: {
      description,
      robots: page ? 'index, follow' : 'noindex',
      'og:type': 'website',
      'og:site_name': fullName,
      'og:title': title,
      'og:description': description,
      'og:url': canonical,
      'og:image': image,
      'og:image:width': '1200',
      'og:image:height': '630',
      'og:image:alt': alt,
      'twitter:card': 'summary_large_image',
      'twitter:creator': links.x.username,
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': image,
      'twitter:image:alt': alt,
    },
  };
}
