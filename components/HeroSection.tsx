import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Private VC Network
        </div>
        <h1 className={styles.headline}>
          Discover High-Signal Startups
          <br />
          <span className={styles.highlight}>Before the Market Does</span>
        </h1>
        <p className={styles.subheadline}>
          Unstuck Labs surfaces exceptional early-stage founders through curated events and
          a rigorous accelerator program. Get early access to the companies shaping tomorrow.
        </p>
        <div className={styles.ctas}>
          <a href="#startups" className={styles.ctaPrimary}>
            Explore Startups
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a href="#events" className={styles.ctaSecondary}>
            View Events
          </a>
        </div>
      </div>
      <div className={styles.backgroundDecor}>
        <div className={styles.blob1} />
        <div className={styles.blob2} />
        <div className={styles.grid} />
      </div>
    </section>
  );
}
