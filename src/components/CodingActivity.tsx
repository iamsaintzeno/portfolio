import { useEffect, useState } from 'react';
import { ArrowUpRight, CodeXml } from 'lucide-react';
import { profile } from '../data/profile';
import { github, githubChart, githubSummary, leetcode, loadLeetCard, type ActivityDay, type SolvedCounts } from '../services/codingProfiles';
import { GitHubIcon } from './SocialLinks';
import styles from './CodingActivity.module.css';

type ImageProps = {
  name: 'GitHub' | 'LeetCode';
  src?: string;
  alt: string;
  days?: ActivityDay[];
};

// Map pointer positions in the two providers' original SVG coordinate systems.
function dayAt(image: HTMLImageElement, x: number, y: number, githubCard: boolean) {
  const bounds = image.getBoundingClientRect();
  const left = (x - bounds.left) * image.naturalWidth / bounds.width;
  const top = (y - bounds.top) * image.naturalHeight / bounds.height;
  const column = Math.floor(githubCard ? (left - 27) / 12 : (left - 20) / 8.85);
  const row = Math.floor(githubCard ? (top - 20) / 12 : (top - 235) / 8.85);
  if (column < 0 || row < 0 || row >= 7) return undefined;
  return column * 7 + row;
}

function ProfileImage({ src, alt, name, days }: ImageProps) {
  const [loaded, setLoaded] = useState<Date>();
  const [failed, setFailed] = useState(false);
  const [index, setIndex] = useState<number>();
  const isGitHub = name === 'GitHub';
  const href = isGitHub ? profile.links.github : profile.links.leetCode;
  const day = index === undefined ? undefined : days?.[index];

  useEffect(() => {
    if (loaded || failed) return;
    const timer = window.setTimeout(() => setFailed(true), 20000);
    return () => window.clearTimeout(timer);
  }, [loaded, failed]);

  const imageClass = [styles.image, isGitHub ? styles.github : styles.leetCode].join(' ');
  const unavailable = failed || src === '';
  if (unavailable) {
    return <div className={styles.fallback}>
      <a className={imageClass} href={href}>Activity unavailable. View {name} profile ↗</a>
    </div>;
  }

  return (
    <div>
      <a href={href} className={imageClass}
        onFocus={() => days && setIndex(days.length - 1)}
        onBlur={() => setIndex(undefined)}
        onMouseLeave={() => setIndex(undefined)}
        onKeyDown={event => {
          if (!days) return;
          const step = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[event.key];
          if (!step) return;
          event.preventDefault();
          setIndex(Math.max(0, Math.min(days.length - 1, (index ?? days.length - 1) + step)));
        }}
      >
        {!loaded && <span role="status">Loading {name} activity…</span>}
        {src && (
          <img src={src} alt={days?.length ? alt + ' Use arrow keys to explore dates.' : alt} referrerPolicy="no-referrer" hidden={!loaded}
            onLoad={() => setLoaded(new Date())} onError={() => setFailed(true)}
            onMouseMove={e => setIndex(dayAt(e.currentTarget, e.clientX, e.clientY, isGitHub))}
          />
        )}
      </a>
      <div className={styles.readout} role="status">
        {loaded && (day
            ? `${day.date} · ${day.count} ${isGitHub ? 'contribution' : 'submission'}${day.count === 1 ? '' : 's'}`
            : `Loaded ${loaded.toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}`)}
      </div>
    </div>
  );
}

function GitHubActivity() {
  const [summary, setSummary] = useState<Awaited<ReturnType<typeof githubSummary>>>();
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    githubSummary(controller.signal).then(setSummary).catch(() => {
      // The calendar is independently available even if its total is missing.
    }).finally(() => clearTimeout(timer));
    return () => controller.abort();
  }, []);

  return (
    <article className={styles.card}>
      <h3><a href={profile.links.github}><GitHubIcon /> GitHub <ArrowUpRight aria-hidden /></a></h3>
      <p>@{github}</p>
      <div className={styles.annual}>
        {summary ? <><strong>{summary.total.toLocaleString('en-US')}</strong> contributions</> : 'Contributions'} in the last year
      </div>
      <ProfileImage name="GitHub" src={githubChart} days={summary?.days}
        alt={`GitHub contribution calendar for ${github} over the previous year.`} />
      <div className={styles.legend} aria-hidden>
        Less <i /><i /><i /><i /><i /> More
      </div>
    </article>
  );
}

function TakeUForwardActivity() {
  const [solved, setSolved] = useState<number | null>();

  useEffect(() => {
    const controller = new AbortController();
    async function refresh() {
      if (document.hidden) return;
      try {
        const response = await fetch('/api/takeuforward', {
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(12000)]),
        });
        if (!response.ok) throw new Error('Profile unavailable');
        const data = await response.json();
        setSolved(Number.isSafeInteger(data.solved) && data.solved >= 0 ? data.solved : null);
      } catch {
        if (!controller.signal.aborted) setSolved(null);
      }
    }

    void refresh();
    const interval = window.setInterval(refresh, 300_000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      controller.abort();
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  return (
    <a className={styles.practice} href={profile.links.takeUForward}>
      TakeUForward
      <span aria-live="polite">
        {solved === undefined ? 'Loading…' : solved === null ? 'View profile ↗' : `${solved} questions solved`}
      </span>
    </a>
  );
}

function LeetCodePreview() {
  const [card, setCard] = useState<Omit<ImageProps, 'name'>>();
  const [counts, setCounts] = useState<SolvedCounts>();
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]);
    let url: string | undefined;
    loadLeetCard(signal, data => {
      if (!signal.aborted) setCounts(data);
    }).then(async ({ image, alt, days }) => {
      if (controller.signal.aborted) return;
      url = URL.createObjectURL(image);
      const preview = new Image();
      preview.src = url;
      await preview.decode();
      if (!controller.signal.aborted) setCard({ src: url, alt, days });
    }).catch(() => {
      if (!controller.signal.aborted) setFailed(true);
    });
    return () => {
      controller.abort();
      if (url) URL.revokeObjectURL(url);
    };
  }, [attempt]);

  if (card) return <ProfileImage name="LeetCode" {...card} />;
  return (
    <div className={styles.fallback}>
      <div className={`${styles.leetCode} ${styles.summary}`}>
        <a href={profile.links.leetCode}>@{leetcode} <ArrowUpRight aria-hidden /></a>
        {counts && (
          <div>
            <strong>{counts.total} solved</strong>
            <p>{counts.easy} Easy · {counts.medium} Medium · {counts.hard} Hard</p>
          </div>
        )}
        <div role="status">
          {failed ? (counts ? 'Heatmap unavailable' : 'Activity unavailable') :
            (counts ? 'Loading heatmap…' : 'Fetching recent activity…')}
        </div>
        {failed && <button onClick={() => {
          setFailed(false);
          setAttempt(n => n + 1);
        }}>Retry</button>}
      </div>
    </div>
  );
}

function LeetCodeActivity() {
  return (
    <article className={styles.card}>
      <h3><a href={profile.links.leetCode}><CodeXml aria-hidden /> LeetCode <ArrowUpRight aria-hidden /></a></h3>
      <LeetCodePreview />
      <TakeUForwardActivity />
    </article>
  );
}

export default function CodingActivity() {
  return <><GitHubActivity /><LeetCodeActivity /></>;
}
