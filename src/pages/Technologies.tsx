import { Brain, Cloud, CodeXml, Database, GitBranch, Server, Webhook, Wrench } from 'lucide-react';
import CodingActivity from '../components/CodingActivity';
import { skills } from '../data/skills';
import styles from './Home.module.css';

const toolkit = [
  ['Languages', CodeXml], ['Backend', Server], ['Applied AI', Brain], ['Databases', Database],
  ['Git', GitBranch], ['APIs', Webhook], ['Deployment', Cloud], ['Tools', Wrench],
] as const;

export default function Technologies() {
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
      <section className={`${styles.group} ${styles.profiles}`}>
        <header>
          <h2>Coding activity</h2>
          <p className={styles.label}>06 — Profiles</p>
        </header>
        <CodingActivity />
      </section>
    </>
  );
}
