import { ArrowDown, FileText, GraduationCap } from 'lucide-react';
import campusCodeLogo from '../assets/campuscode-logo-mark.png';
import Portrait from '../components/Portrait';
import { Link } from 'react-router-dom';
import SocialLinks from '../components/SocialLinks';
import { profile } from '../data/profile';
import SelectedWork from './SelectedWork';
import Technologies from './Technologies';
import styles from './Home.module.css';

export default function Home() {
  const { education, experience } = profile;
  return (
    <div className={styles.grid}>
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
