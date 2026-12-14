import { Link } from 'react-router-dom';
import styles from './SiteFrame.module.css';

export function Navbar() {
  return (
    <header className={styles.header}>
      <Link to="/">Rushi Surose.</Link>
      <nav aria-label="Main">
        <Link to="/#about">About</Link>
        <Link to="/#projects">Work</Link>
        <Link to="/resume">Resume</Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <span>© Rushi Surose</span>
      <span>Designed with simplicity.</span>
    </footer>
  );
}
