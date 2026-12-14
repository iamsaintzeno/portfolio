import { useRef, useState } from 'react';
import { RotateCcw, RotateCw } from 'lucide-react';
import ProjectImage from '../components/ProjectImage';
import { projects, type CaseStudy } from '../data/projects';
import styles from './Home.module.css';
import card from './ProjectCard.module.css';

const tabs = ['problem', 'solution'] as const;

function ProjectCard({ project }: { project: CaseStudy }) {
  const [flipped, setFlipped] = useState(false);
  const [selected, setSelected] = useState(0);
  const trigger = useRef<HTMLButtonElement>(null);
  const tabList = useRef<HTMLDivElement>(null);
  const { id, name } = project;

  function flip(open: boolean) {
    setFlipped(open);
    if (open) setSelected(0);
    requestAnimationFrame(() => {
      const target = open ? tabList.current?.querySelector('button') : trigger.current;
      target?.focus({ preventScroll: true });
    });
  }

  return (
    <article className={card.project} data-flipped={flipped}
      onKeyDown={event => {
        if (flipped && event.key === 'Escape') flip(false);
      }}>
      <div className={card.front} inert={flipped}>
        <ProjectImage project={project} thumbnail />
        <h3>
          <button ref={trigger} onClick={() => flip(true)} aria-label={`Flip ${name} for details`}>
            {name} <RotateCw aria-hidden />
          </button>
        </h3>
        <p>{project.summary} · <a href={project.links.repository}>Source code</a></p>
      </div>
      <div className={card.back} inert={!flipped}>
        <div className={card.heading}>
          <h3>{name}</h3>
          <button onClick={() => flip(false)} aria-label={`Flip ${name} back`}>
            <RotateCcw aria-hidden /> Back
          </button>
        </div>
        <div className={card.tabs} role="tablist" aria-label={name} ref={tabList}>
          {tabs.map((tab, index) => (
            <button key={tab} id={`${id}-${tab}`} role="tab"
              aria-selected={selected === index} aria-controls={`${id}-${tab}-panel`}
              tabIndex={selected === index ? 0 : -1}
              onClick={() => setSelected(index)}
              onKeyDown={event => {
                const next = { ArrowLeft: 1 - index, ArrowRight: 1 - index, Home: 0, End: 1 }[event.key];
                if (next === undefined) return;
                event.preventDefault();
                setSelected(next);
                tabList.current?.querySelectorAll('button')[next].focus();
              }}>
              {index === 0 ? 'The problem' : 'The solution'}
            </button>
          ))}
        </div>
        <div className={card.panels}>
          {tabs.map((tab, index) => (
            <p key={tab} id={`${id}-${tab}-panel`} role="tabpanel" tabIndex={0}
              aria-labelledby={`${id}-${tab}`} aria-hidden={selected !== index}>
              {tab === 'problem' ? project.problem : project.cardSolution}
            </p>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function SelectedWork() {
  return (
    <section id="projects" tabIndex={-1} className={styles.group}>
      <header>
        <h2>Selected projects</h2>
        <p className={styles.label}>04 — Work</p>
      </header>
      {projects.map(project => <ProjectCard key={project.id} project={project} />)}
    </section>
  );
}
