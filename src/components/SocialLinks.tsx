import { Mail } from 'lucide-react';
import { profile } from '../data/profile';

export function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" fill="none" aria-hidden>
      <path d="M9 22v-3c-4 1-4-2-6-2m6 2c0-1 .3-2 1-2.5C5 16 3 14 3 10c0-1.5.5-3 1.5-4C4 5 4 3 4.5 2c2 0 3 1 4 1.5a14 14 0 0 1 7 0C17 2.5 18 2 19.5 2c.5 1 .5 3 0 4 1 1 1.5 2.5 1.5 4 0 4-2 6-7 6.5.7.5 1 1.5 1 2.5v3" />
    </svg>
  );
}

export default function SocialLinks() {
  const { github, linkedIn, x, email } = profile.links;
  return (
    <>
      <a href={github} aria-label="GitHub"><GitHubIcon /></a>
      <a href={linkedIn} aria-label="LinkedIn">
        <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" fill="none" aria-hidden>
          <circle cx="4" cy="4" r="2" />
          <path d="M2 9h4v13H2zM10 9h4v2c3-5 8-2 8 3v8h-4v-7c0-4-4-4-4 0v7h-4z" />
        </svg>
      </a>
      <a
        href={x.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`X (Twitter) ${x.username} (opens in a new tab)`}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932zM17.61 20.644h2.039L6.486 3.24H4.298z" />
        </svg>
      </a>
      <a href={`mailto:${email}`} aria-label="Email"><Mail aria-hidden /></a>
    </>
  );
}
