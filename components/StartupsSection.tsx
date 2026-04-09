'use client';
import { useState, useMemo } from 'react';
import styles from './StartupsSection.module.css';
import StartupCard from './StartupCard';
import StartupModal from './StartupModal';
import { startups, events } from '../data/startups';
import { Startup, FilterState } from '../types';

const sectors = ['All', ...Array.from(new Set(startups.map((s) => s.sector)))];
const stages = ['All', ...Array.from(new Set(startups.map((s) => s.stage)))];

export default function StartupsSection() {
  const [filters, setFilters] = useState<FilterState>({
    sector: 'All',
    stage: 'All',
    event: 'All',
    search: '',
  });
  const [selected, setSelected] = useState<Startup | null>(null);

  const eventOptions = ['All', ...events.map((e) => e.id)];

  const filtered = useMemo(() => {
    return startups.filter((s) => {
      const matchSector = filters.sector === 'All' || s.sector === filters.sector;
      const matchStage = filters.stage === 'All' || s.stage === filters.stage;
      const matchEvent = filters.event === 'All' || s.events.includes(filters.event);
      const matchSearch =
        filters.search === '' ||
        s.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        s.tagline.toLowerCase().includes(filters.search.toLowerCase()) ||
        s.tags.some((t) => t.toLowerCase().includes(filters.search.toLowerCase()));
      return matchSector && matchStage && matchEvent && matchSearch;
    });
  }, [filters]);

  const featured = filtered.filter((s) => s.featured);
  const rest = filtered.filter((s) => !s.featured);

  return (
    <section id="startups" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionLabel}>Portfolio</div>
          <h2 className={styles.sectionTitle}>Startups in the Network</h2>
          <p className={styles.sectionDesc}>
            Explore companies that have presented at Unstuck Tuesday events or gone through our accelerator.
          </p>
        </div>

        <div className={styles.filterBar}>
          <div className={styles.searchWrapper}>
            <svg className={styles.searchIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              className={styles.searchInput}
              type="text"
              placeholder="Search startups, sectors, tags..."
              value={filters.search}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setFilters((f) => ({ ...f, search: e.target.value }))
              }
            />
          </div>

          <div className={styles.selects}>
            <select
              className={styles.select}
              value={filters.sector}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                setFilters((f) => ({ ...f, sector: e.target.value }))
              }
            >
              {sectors.map((s) => (
                <option key={s} value={s}>{s === 'All' ? 'All Sectors' : s}</option>
              ))}
            </select>

            <select
              className={styles.select}
              value={filters.stage}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                setFilters((f) => ({ ...f, stage: e.target.value }))
              }
            >
              {stages.map((s) => (
                <option key={s} value={s}>{s === 'All' ? 'All Stages' : s}</option>
              ))}
            </select>

            <select
              className={styles.select}
              value={filters.event}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                setFilters((f) => ({ ...f, event: e.target.value }))
              }
            >
              {eventOptions.map((id) => {
                const ev = events.find((e) => e.id === id);
                return (
                  <option key={id} value={id}>
                    {id === 'All' ? 'All Events' : ev ? ev.name : id}
                  </option>
                );
              })}
            </select>
          </div>
        </div>

        <div className={styles.resultsBar}>
          <span className={styles.resultsCount}>
            {filtered.length} {filtered.length === 1 ? 'startup' : 'startups'} found
          </span>
          {(filters.sector !== 'All' || filters.stage !== 'All' || filters.event !== 'All' || filters.search !== '') && (
            <button
              className={styles.clearBtn}
              onClick={() => setFilters({ sector: 'All', stage: 'All', event: 'All', search: '' })}
            >
              Clear filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>🔍</div>
            <p className={styles.emptyTitle}>No startups found</p>
            <p className={styles.emptyDesc}>Try adjusting your filters or search query.</p>
          </div>
        ) : (
          <>
            {featured.length > 0 && (
              <div className={styles.featuredSection}>
                <div className={styles.subsectionLabel}>
                  <span className={styles.featuredBadge}>⭐ Featured</span>
                </div>
                <div className={styles.featuredGrid}>
                  {featured.map((s) => (
                    <StartupCard key={s.id} startup={s} onSelect={setSelected} featured />
                  ))}
                </div>
              </div>
            )}
            {rest.length > 0 && (
              <div className={styles.grid}>
                {rest.map((s) => (
                  <StartupCard key={s.id} startup={s} onSelect={setSelected} featured={false} />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {selected && (
        <StartupModal startup={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
