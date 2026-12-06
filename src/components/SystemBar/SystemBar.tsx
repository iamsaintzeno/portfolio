import { useState, useEffect } from 'react';
import { Search, PanelsTopLeft } from 'lucide-react';
import styles from './SystemBar.module.css';

export function SystemBar({ onSearch }: { onSearch: () => void }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  return <header className={styles.bar}>
    <strong><PanelsTopLeft aria-hidden="true" size={19} /> RUSHI.OS</strong>
    <span className={styles.label}>Engineering Workspace</span>
    <button onClick={onSearch} aria-label="Application search"><Search size={16} /><span>Search</span></button>
    <time dateTime={now.toISOString()}>
      <span>{now.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
      {now.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
    </time>
  </header>;
}
