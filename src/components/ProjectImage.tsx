import type { CaseStudy } from '../data/projects';
import styles from './ProjectImage.module.css';

export default function ProjectImage({ project, thumbnail = false }: {
  project: CaseStudy;
  thumbnail?: boolean;
}) {
  const featured = thumbnail && project.id === 'droplink';

  return (
    <figure className={styles.frame}>
      <img
        className={featured ? styles.featured : styles.screen}
        src={project.image}
        alt={project.imageAlt}
        loading={thumbnail ? 'lazy' : 'eager'}
        width="1440"
        height="900"
      />
      {!thumbnail && <figcaption>{project.caption}</figcaption>}
    </figure>
  );
}
