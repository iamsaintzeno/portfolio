import { ArrowDown, CodeXml, FileText, GraduationCap, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import SocialLinks from '../components/SocialLinks';
import { profile } from '../data/profile';
import SelectedWork from './SelectedWork';
import Technologies from './Technologies';
import styles from './Home.module.css';

export default function Home() {
  const { education } = profile;
  return (
    <div className={styles.grid}>
      <section className={styles.intro}>
        <p className={styles.label}>Introduction</p>
        <h1>Hi, I'm {profile.displayName}.</h1>
        <strong>Applied AI &amp; Backend Engineering</strong>
        <p>Computer engineering student interested in building practical and reliable software.</p>
        <div className={styles.links}>
          <Link to="/resume">Resume <ArrowDown aria-hidden /></Link>
          <SocialLinks />
        </div>
      </section>
      <div className={styles.placeholder}>
        <UserRound aria-hidden /> Portrait
      </div>
      <section id="about" tabIndex={-1}>
        <p className={styles.label}>01 — About</p>
        <h2>A little about me</h2>
        <p>I study computer engineering in Pune. I like figuring out how things work, from web interfaces to AI tools that run locally.</p>
      </section>
      <section>
        <p className={styles.label}>02 — Education</p>
        <GraduationCap className={styles.icon} aria-hidden />
        <h2>{education.degree}</h2>
        <p>{education.institution} · Expected {education.expectedGraduationYear}</p>
      </section>
      <section className={styles.experience}>
        <p className={styles.label}>03 — Experience</p>
        <div>
          <CodeXml aria-hidden />
          <div><h2>CampusCode</h2>Development contributions</div>
        </div>
        <p>Member of the CampusCode frontend team.</p>
      </section>
      <SelectedWork />
      <Technologies />
      <section>
        <FileText className={styles.icon} aria-hidden />
        <h2><Link to="/resume">Resume</Link></h2>
        <p>View and download PDF</p>
      </section>
      <section className={styles.contact} id="contact">
        <h2>Get in touch</h2>
        <p>Open to opportunities</p>
        <div className={styles.links}><SocialLinks /></div>
      </section>
    </div>
  );
}
