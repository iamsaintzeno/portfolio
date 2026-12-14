import { Brain, Cloud, CodeXml, Database, GitBranch, Server, Webhook, Wrench } from 'lucide-react';
import { GitHubIcon } from '../components/SocialLinks';
import { profile } from '../data/profile';
import { skills } from '../data/skills';
import styles from './Home.module.css';

const toolkit = [
  ['Languages', CodeXml], ['Backend', Server], ['Applied AI', Brain], ['Databases', Database],
  ['Git', GitBranch], ['APIs', Webhook], ['Deployment', Cloud], ['Tools', Wrench],
] as const;

export default function Technologies() {
  const { leetCode, takeUForward } = profile.achievements;
  return (
    <>
      <section className={styles.tech}>
        <p className={styles.label}>05 — Technologies</p>
        <h2>My technical toolkit</h2>
        <ul>
          {toolkit.map(([name, Icon]) => (
            <li key={name}>
              <Icon aria-hidden />
              {name}
              <small>{skills[name].join(' · ')}</small>
            </li>
          ))}
        </ul>
      </section>
      <section className={styles.group}>
        <header>
          <h2>Coding activity</h2>
          <p className={styles.label}>06 — Profiles</p>
        </header>
        <article>
          <h3><a href={profile.links.github}><GitHubIcon /> GitHub</a></h3>
          <div className={styles.activity} aria-hidden>
            {Array.from({ length: 140 }, (_, index) => <span key={index} />)}
          </div>
          <p>Contribution activity · Preview only</p>
        </article>
        <article>
          <h3><a href={profile.links.leetCode}><CodeXml aria-hidden /> LeetCode</a></h3>
          <div className={styles.stats}>
            <span>{leetCode.solved} solved</span>
            <div>Rating {leetCode.rating.toLocaleString('en-US')}<br /><small>{profile.resumeDate}</small></div>
          </div>
          <a className={styles.practice} href={profile.links.takeUForward}>
            TakeUForward · {takeUForward.solved} solved
          </a>
        </article>
      </section>
    </>
  );
}
