import styles from './EventsSection.module.css';
import { events } from '../data/startups';
import { Event } from '../types';

function EventTypeLabel({ type }: { type: Event['type'] }) {
  const labels: Record<Event['type'], string> = {
    tuesday: 'Unstuck Tuesday',
    accelerator: 'Accelerator',
    'demo-day': 'Demo Day',
    workshop: 'Workshop',
  };
  const colors: Record<Event['type'], string> = {
    tuesday: '#3b82f6',
    accelerator: '#f97316',
    'demo-day': '#10b981',
    workshop: '#8b5cf6',
  };
  return (
    <span className={styles.typeLabel} style={{ color: colors[type], background: `${colors[type]}18` }}>
      {labels[type]}
    </span>
  );
}

function EventCard({ event }: { event: Event }) {
  const emojis: Record<Event['type'], string> = {
    tuesday: '📅',
    accelerator: '🚀',
    'demo-day': '🎤',
    workshop: '🔧',
  };

  return (
    <div className={styles.eventCard}>
      <div className={styles.eventIcon}>{emojis[event.type]}</div>
      <div className={styles.eventContent}>
        <div className={styles.eventTopRow}>
          <EventTypeLabel type={event.type} />
          <span className={styles.eventDate}>{event.date}</span>
        </div>
        <h3 className={styles.eventName}>{event.name}</h3>
        <p className={styles.eventDesc}>{event.description}</p>
        <div className={styles.eventFooter}>
          <span className={styles.startupCount}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            {event.startupCount} startups
          </span>
          <button className={styles.eventViewBtn}>View Startups →</button>
        </div>
      </div>
    </div>
  );
}

export default function EventsSection() {
  return (
    <section id="events" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionLabel}>Events</div>
          <h2 className={styles.sectionTitle}>Where We Find Founders</h2>
          <p className={styles.sectionDesc}>
            From monthly community meetups to structured accelerator cohorts, every Unstuck Labs event
            is a curated signal for investors.
          </p>
        </div>

        <div className={styles.eventsGrid}>
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        <div className={styles.cta}>
          <div className={styles.ctaInner}>
            <div className={styles.ctaContent}>
              <h3 className={styles.ctaTitle}>Want early access to every cohort?</h3>
              <p className={styles.ctaDesc}>
                Join our VC partner network and get first looks at startups before they pitch elsewhere.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <button className={styles.ctaBtn}>Apply for VC Access</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
