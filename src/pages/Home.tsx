import { useLayoutEffect, useRef, type PointerEvent } from 'react';
import { ArrowDown, FileText, GraduationCap } from 'lucide-react';
import campusCodeLogo from '../assets/campuscode-logo-mark.png';
import Portrait from '../components/Portrait';
import { Link } from 'react-router-dom';
import SocialLinks from '../components/SocialLinks';
import { profile } from '../data/profile';
import SelectedWork from './SelectedWork';
import Technologies from './Technologies';
import styles from './Home.module.css';

const cardSelector = `.${styles.grid} > :not(.${styles.group}), .${styles.group} article`;

function handlePress(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'touch' || !event.isPrimary) return;
  const card = (event.target as Element).closest(cardSelector);
  card?.classList.toggle(styles.pressed, event.type === 'pointerdown');
}

export default function Home() {
  const grid = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!grid.current || !('IntersectionObserver' in window)) return;
    const tiles = grid.current.querySelectorAll<HTMLElement>(
      `${cardSelector}, .${styles.group} > header`,
    );
    let nextStart = 0;
    const observer = new IntersectionObserver(entries => {
      const now = performance.now();
      // Keep neighboring rows in sequence without queuing a long wait after a fast scroll.
      nextStart = Math.max(now, Math.min(nextStart, now + 270));
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue;
        target.style.setProperty('--delay', `${nextStart - now}ms`);
        target.classList.replace(styles.pending, styles.enter);
        observer.unobserve(target);
        nextStart += 135;
      }
    }, { rootMargin: '0px 0px -36px' });

    tiles.forEach(tile => {
      tile.classList.add(styles.pending);
      observer.observe(tile);
    });
    return () => {
      observer.disconnect();
      tiles.forEach(tile => tile.classList.remove(styles.pending, styles.enter));
    };
  }, []);

  const { education, experience } = profile;
  return (
    <div ref={grid} className={styles.grid}
      onPointerDown={handlePress} onPointerUp={handlePress} onPointerCancel={handlePress}>
      <section className={styles.intro}>
        <p className={styles.label}>Introduction</p>
        <h1>Hi, I'm {profile.displayName}.</h1>
        <strong>{profile.direction}</strong>
        <p>{profile.introduction}</p>
        <div className={styles.links}>
          <Link to="/resume">Resume <ArrowDown aria-hidden /></Link>
          <SocialLinks />
        </div>
      </section>
      <Portrait className={styles.portrait} alt={profile.fullName} />
      <section id="about" tabIndex={-1}>
        <p className={styles.label}>01 — About</p>
        <h2>A little about me</h2>
        <p>{profile.about}</p>
      </section>
      <section className={styles.education}>
        <p className={styles.label}>02 — Education</p>
        <GraduationCap className={styles.icon} aria-hidden />
        <h2>{education.degree}</h2>
        <p>{education.institution}</p>
        <p>CGPA {education.cgpa} · Expected graduation {education.expectedGraduationYear}</p>
      </section>
      <section className={styles.experience}>
        <p className={styles.label}>03 — Experience</p>
        <div>
          <img className={styles.logo} src={campusCodeLogo} alt="" width="52" height="52" />
          <div><h2>{experience.organization}</h2>{experience.role}</div>
        </div>
        <p>{experience.summary}</p>
      </section>
      <SelectedWork />
      <Technologies />
      <section className={styles.resume}>
        <FileText className={styles.icon} aria-hidden />
        <h2><Link to="/resume">Resume</Link></h2>
        <p>View and download PDF</p>
      </section>
      <section className={styles.contact} id="contact">
        <h2>Get in touch</h2>
        <p>{profile.availability}</p>
        <div className={styles.links}><SocialLinks /></div>
      </section>
    </div>
  );
}
