import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoMark}>U</span>
              <div className={styles.logoText}>
                <span className={styles.logoName}>Unstuck Labs</span>
                <span className={styles.logoSub}>VC Portal</span>
              </div>
            </div>
            <p className={styles.brandDesc}>
              Building Austin&apos;s most connected early-stage founder community.
              We surface exceptional startups through curated events and rigorous programs.
            </p>
          </div>

          <div className={styles.links}>
            <div className={styles.linkGroup}>
              <p className={styles.linkGroupTitle}>Platform</p>
              <a href="#startups" className={styles.link}>Startups</a>
              <a href="#events" className={styles.link}>Events</a>
              <a href="#" className={styles.link}>Accelerator</a>
              <a href="#" className={styles.link}>Unstuck Tuesday</a>
            </div>
            <div className={styles.linkGroup}>
              <p className={styles.linkGroupTitle}>Investors</p>
              <a href="#" className={styles.link}>Request Access</a>
              <a href="#" className={styles.link}>VC Partnership</a>
              <a href="#" className={styles.link}>Deal Flow</a>
            </div>
            <div className={styles.linkGroup}>
              <p className={styles.linkGroupTitle}>Company</p>
              <a href="#" className={styles.link}>About</a>
              <a href="#" className={styles.link}>Team</a>
              <a href="#" className={styles.link}>Contact</a>
              <a href="#" className={styles.link}>Privacy</a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>© {new Date().getFullYear()} Unstuck Labs. All rights reserved.</p>
          <p className={styles.disclaimer}>For accredited investors only. Not financial advice.</p>
        </div>
      </div>
    </footer>
  );
}
