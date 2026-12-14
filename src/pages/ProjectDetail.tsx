import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import ProjectImage from '../components/ProjectImage';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import styles from './ProjectDetail.module.css';

function BackToWork() {
  return <Link to="/#projects"><ArrowLeft aria-hidden /> All projects</Link>;
}

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find(item => item.id === id);
  if (!project) return <article className="detail"><BackToWork /><h1>Project not found</h1></article>;

  return (
    <article className={styles.study}>
      <title>{`${project.name} | ${profile.fullName}`}</title>
      <BackToWork />
      <header>
        <p className={styles.label}>{project.category} · {project.status}</p>
        <h1>{project.name}</h1>
        <p>{project.description}</p>
        <ul className={styles.stack} aria-label="Technology stack">
          {project.stack.map(tool => <li key={tool}>{tool}</li>)}
        </ul>
        <div className={styles.links}>
          <a href={project.links.repository}>Source code <ArrowUpRight aria-hidden /></a>
          {project.links.demo && <a href={project.links.demo}>Live demo <ArrowUpRight aria-hidden /></a>}
        </div>
      </header>
      <ProjectImage project={project} />
      <div className={styles.pair}>
        <section>
          <h2>01 — The problem</h2>
          <p>{project.problem}</p>
        </section>
        <section>
          <h2>02 — What works today</h2>
          <p>{project.solution}</p>
        </section>
      </div>
      <section>
        <p className={styles.label}>03 — Architecture</p>
        <h2>{project.flowTitle}</h2>
        <ol className={styles.flow}>
          {project.flow.map(([stage, detail], index) => (
            <li key={stage}>
              <h3>{stage}</h3>
              {detail}
              {index < project.flow.length - 1 && <ArrowRight aria-hidden />}
            </li>
          ))}
        </ol>
      </section>
      <section className={styles.decisions}>
        <h2>04 — Engineering trade-offs</h2>
        {project.decisions.map(([title, explanation]) => (
          <div key={title}>
            <h3>{title}</h3>
            <p>{explanation}</p>
          </div>
        ))}
      </section>
      <div className={styles.pair}>
        <section>
          <h2>05 — What I learned</h2>
          <p>{project.lesson}</p>
        </section>
        <section>
          <h2>06 — Next steps</h2>
          <p>{project.next}</p>
        </section>
      </div>
      <BackToWork />
    </article>
  );
}
