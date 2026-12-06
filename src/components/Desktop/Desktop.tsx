import { profile } from '../../data/profile';
import styles from './Desktop.module.css';

export function Desktop() {
  return (
    <div className={styles.workspace}>
      <header className={styles.header}>
        <span className={styles.brand}>RUSHI.OS</span>
        <span className={styles.subtitle}>The Engineer&apos;s Desktop</span>
      </header>
      <main className={styles.desktop}>
        <div className={styles.intro}>
          <h1>Hey, I&apos;m {profile.displayName}.</h1>
          <p>I build intelligent systems.</p>
        </div>
      </main>
    </div>
  );
}
