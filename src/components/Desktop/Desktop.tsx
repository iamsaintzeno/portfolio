import { useRef, useState } from 'react';
import { ArrowUpRight, Terminal } from 'lucide-react';
import { apps, type AppId } from '../../data/apps';
import { profile } from '../../data/profile';
import { SystemBar } from '../SystemBar/SystemBar';
import { Dock } from '../Dock/Dock';
import { DesktopIcon } from './DesktopIcon';
import styles from './Desktop.module.css';

export function Desktop() {
  const heading = useRef<HTMLHeadingElement>(null);
  const [message, setMessage] = useState('');
  function launch(id: AppId) {
    if (id === 'home') {
      setMessage('');
      heading.current?.focus();
      return;
    }
    const app = apps.find(item => item.id === id);
    setMessage(app?.title + ' is unavailable in this desktop preview.');
  }
  return <div className={styles.workspace}>
    <SystemBar onSearch={() => setMessage('Application search is unavailable in this desktop preview.')} />
    <main className={styles.desktop}>
      <section aria-labelledby="greeting">
        <p className={styles.welcome}>Welcome to my workspace.</p>
        <h1 id="greeting" ref={heading} tabIndex={-1}>Hey, I'm {profile.displayName}.</h1>
        <p className={styles.tagline}>I build intelligent systems.</p>
        <p className={styles.position}>Computer Engineering Student | Applied AI | Backend Engineering</p>
        <div className={styles.actions}>
          <button onClick={() => launch('projects')}>Explore Projects <ArrowUpRight size={17} /></button>
          <button onClick={() => launch('terminal')}><Terminal size={17} /> Open Terminal</button>
        </div>
      </section>
      <nav aria-label="Desktop applications" className={styles.apps}>
        {apps.filter(app => app.id !== 'home').map(app => <DesktopIcon key={app.id} app={app} onLaunch={launch} />)}
      </nav>
    </main>
    <footer className={styles.footer}>
      <div role="status" className={styles.status}>{message}</div>
      <Dock onLaunch={launch} />
    </footer>
  </div>;
}
