'use client';
import { useState } from 'react';
import styles from './Header.module.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <span className={styles.logoMark}>U</span>
          <div className={styles.logoText}>
            <span className={styles.logoName}>Unstuck Labs</span>
            <span className={styles.logoTagline}>VC Portal</span>
          </div>
        </div>

        <nav className={styles.nav}>
          <a href="#startups" className={styles.navLink}>Startups</a>
          <a href="#events" className={styles.navLink}>Events</a>
          <a href="#about" className={styles.navLink}>About</a>
        </nav>

        <div className={styles.actions}>
          <button className={styles.btnOutline}>Request Access</button>
          <button className={styles.btnPrimary}>Sign In</button>
        </div>

        <button
          className={styles.menuToggle}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`${styles.bar} ${menuOpen ? styles.barOpen1 : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.barOpen2 : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.barOpen3 : ''}`} />
        </button>
      </div>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          <a href="#startups" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Startups</a>
          <a href="#events" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Events</a>
          <a href="#about" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>About</a>
          <div className={styles.mobileActions}>
            <button className={styles.btnOutline}>Request Access</button>
            <button className={styles.btnPrimary}>Sign In</button>
          </div>
        </div>
      )}
    </header>
  );
}
