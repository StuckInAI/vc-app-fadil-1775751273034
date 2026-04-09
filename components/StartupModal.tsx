'use client';
import { useEffect } from 'react';
import styles from './StartupModal.module.css';
import { Startup } from '../types';
import { events } from '../data/startups';

interface StartupModalProps {
  startup: Startup;
  onClose: () => void;
}

const stageColors: Record<string, string> = {
  'Pre-Seed': '#8b5cf6',
  'Seed': '#10b981',
  'Series A': '#3b82f6',
  'Series B': '#f59e0b',
};

export default function StartupModal({ startup, onClose }: StartupModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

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
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        <div className={styles.modalHeader}>
          <div className={styles.headerLeft}>
            <div className={styles.logo} style={{ background: logoColor }}>
              {startup.logo}
            </div>
            <div>
              <h2 className={styles.name}>{startup.name}</h2>
              <p className={styles.tagline}>{startup.tagline}</p>
            </div>
          </div>
          <div className={styles.headerMeta}>
            <span className={styles.stage} style={{ color: stageColor, background: `${stageColor}18` }}>
              {startup.stage}
            </span>
            <span className={styles.sector}>{startup.sector}</span>
          </div>
        </div>

        <div className={styles.modalBody}>
          <div className={styles.mainCol}>
            <div className={styles.section}>
              <h4 className={styles.sectionLabel}>About</h4>
              <p className={styles.description}>{startup.description}</p>
            </div>

            <div className={styles.section}>
              <h4 className={styles.sectionLabel}>Traction</h4>
              <div className={styles.tractionBox}>
                <span className={styles.tractionIcon}>📈</span>
                <span className={styles.tractionText}>{startup.traction}</span>
              </div>
            </div>

            <div className={styles.section}>
              <h4 className={styles.sectionLabel}>Founders</h4>
              <div className={styles.founders}>
                {startup.founders.map((founder) => (
                  <div key={founder.name} className={styles.founder}>
                    <div className={styles.founderAvatar}>
                      {founder.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div>
                      <p className={styles.founderName}>{founder.name}</p>
                      <p className={styles.founderRole}>{founder.role}</p>
                    </div>
                    <a href={founder.linkedin} className={styles.linkedinBtn}>
                      in
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {startupEvents.length > 0 && (
              <div className={styles.section}>
                <h4 className={styles.sectionLabel}>Events</h4>
                <div className={styles.events}>
                  {startupEvents.map((ev) => (
                    <div key={ev.id} className={styles.eventItem}>
                      <span className={styles.eventEmoji}>
                        {ev.type === 'tuesday' ? '📅' : ev.type === 'accelerator' ? '🚀' : ev.type === 'demo-day' ? '🎤' : '🔧'}
                      </span>
                      <div>
                        <p className={styles.eventName}>{ev.name}</p>
                        <p className={styles.eventDate}>{ev.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className={styles.sideCol}>
            <div className={styles.infoCard}>
              <div className={styles.infoRow}>
                <span className={styles.infoKey}>Location</span>
                <span className={styles.infoValue}>{startup.location}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoKey}>Founded</span>
                <span className={styles.infoValue}>{startup.foundedYear}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoKey}>Team Size</span>
                <span className={styles.infoValue}>{startup.teamSize} people</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoKey}>Raising</span>
                <span className={styles.infoValue} style={{ color: 'var(--accent)', fontWeight: 800 }}>{startup.askAmount}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoKey}>Website</span>
                <span className={styles.infoValue}>{startup.website}</span>
              </div>
            </div>

            <div className={styles.tags}>
              {startup.tags.map((tag) => (
                <span key={tag} className={styles.tag}>{tag}</span>
              ))}
            </div>

            <div className={styles.actions}>
              <button className={styles.btnPrimary}>Request Intro</button>
              <button className={styles.btnSecondary}>Save to Watchlist</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
