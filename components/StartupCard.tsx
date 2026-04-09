import styles from './StartupCard.module.css';
import { Startup } from '../types';
import { events } from '../data/startups';

interface StartupCardProps {
  startup: Startup;
  onSelect: (startup: Startup) => void;
  featured: boolean;
}

const stageColors: Record<string, string> = {
  'Pre-Seed': '#8b5cf6',
  'Seed': '#10b981',
  'Series A': '#3b82f6',
  'Series B': '#f59e0b',
};

export default function StartupCard({ startup, onSelect, featured }: StartupCardProps) {
  const logoColors = [
    '#f97316', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#06b6d4', '#ef4444'
  ];
  const colorIndex = startup.name.charCodeAt(0) % logoColors.length;
  const logoColor = logoColors[colorIndex];
  const stageColor = stageColors[startup.stage] || '#94a3b8';

  const startupEvents = startup.events
    .map((id) => events.find((e) => e.id === id))
    .filter((e): e is NonNullable<typeof e> => e !== undefined);

  return (
    <div
      className={`${styles.card} ${featured ? styles.featured : ''}`}
      onClick={() => onSelect(startup)}
    >
      <div className={styles.cardTop}>
        <div className={styles.logoWrap}>
          <div className={styles.logo} style={{ background: logoColor }}>
            {startup.logo}
          </div>
        </div>
        <div className={styles.meta}>
          <span className={styles.stage} style={{ color: stageColor, background: `${stageColor}18` }}>
            {startup.stage}
          </span>
          <span className={styles.sector}>{startup.sector}</span>
        </div>
      </div>

      <div className={styles.cardBody}>
        <h3 className={styles.name}>{startup.name}</h3>
        <p className={styles.tagline}>{startup.tagline}</p>

        <div className={styles.traction}>
          <span className={styles.tractionIcon}>📈</span>
          <span className={styles.tractionText}>{startup.traction}</span>
        </div>
      </div>

      <div className={styles.cardFooter}>
        <div className={styles.tags}>
          {startup.tags.slice(0, 2).map((tag) => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>
        <div className={styles.info}>
          <span className={styles.location}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z" />
              <circle cx="12" cy="9" r="2" />
            </svg>
            {startup.location}
          </span>
          <span className={styles.ask}>{startup.askAmount}</span>
        </div>
      </div>

      {startupEvents.length > 0 && (
        <div className={styles.eventBadges}>
          {startupEvents.slice(0, 2).map((ev) => (
            <span
              key={ev.id}
              className={`${styles.eventBadge} ${styles[`event_${ev.type.replace('-', '_')}`]}`}
            >
              {ev.type === 'tuesday' ? '📅' : ev.type === 'accelerator' ? '🚀' : ev.type === 'demo-day' ? '🎤' : '🔧'}
              {ev.name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
