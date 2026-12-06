import { type apps, type LaunchApp } from '../../data/apps';
import styles from './Desktop.module.css';

export function DesktopIcon({ app, onLaunch }: { app: typeof apps[number]; onLaunch: LaunchApp }) {
  const Icon = app.icon;
  return <button className={styles.icon} onClick={() => onLaunch(app.id)} title={app.description}>
    <span><Icon aria-hidden="true" size={24} /></span>{app.title}
  </button>;
}
