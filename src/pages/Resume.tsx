import { Download } from 'lucide-react';
import { profile } from '../data/profile';
import resumeUrl from '../../Rushikesh Surose - Resume (2026 - DEC).pdf?url';

export default function Resume() {
  return (
    <article className="detail">
      <h1>Resume</h1>
      <p>{profile.fullName} · {profile.resumeDate}</p>
      <a href={resumeUrl}>Open PDF</a>
      <a href={resumeUrl} download={profile.resume.fileName}>
        Download PDF <Download aria-hidden />
      </a>
    </article>
  );
}
