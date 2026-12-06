import { apps, type LaunchApp } from '../../data/apps';
import styles from './Dock.module.css';

export function Dock({ onLaunch }: { onLaunch: LaunchApp }) {
  return <nav aria-label="Application dock" className={styles.dock}>
    {apps.map(({ id, title, icon: Icon, description }) =>
      <button key={id} aria-label={title} title={title + ' — ' + description} onClick={() => onLaunch(id)}>
        <Icon size={22} aria-hidden="true" />
      </button>
    )}
  </nav>;
}
