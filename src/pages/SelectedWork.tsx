import { ArrowUpRight } from 'lucide-react';
import ProjectImage from '../components/ProjectImage';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import styles from './Home.module.css';

export default function SelectedWork() {
  return (
    <section id="projects" tabIndex={-1} className={styles.group}>
      <header>
        <h2>Selected projects</h2>
        <p className={styles.label}>04 — Work</p>
      </header>
      {projects.map(project => (
        <article key={project.id} className={project.id === 'droplink' ? styles.featured : styles.project}>
          <ProjectImage project={project} thumbnail />
          <h3>
            <Link to={`/projects/${project.id}`}>
              {project.name} <ArrowUpRight aria-hidden />
            </Link>
          </h3>
          <p>
            {project.summary}
            {project.id === 'droplink' && <> · <a href={project.links.repository}>Source code</a></>}
          </p>
        </article>
      ))}
    </section>
  );
}
