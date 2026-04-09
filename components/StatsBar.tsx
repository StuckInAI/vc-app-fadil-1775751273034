import styles from './StatsBar.module.css';

const stats = [
  { value: '80+', label: 'Startups in Network' },
  { value: '$24M', label: 'Raised by Alumni' },
  { value: '3', label: 'Accelerator Cohorts' },
  { value: '40+', label: 'Unstuck Tuesday Events' },
  { value: '120+', label: 'Active Investors' },
];

export default function StatsBar() {
  return (
    <div className={styles.statsBar}>
      <div className={styles.container}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <span className={styles.value}>{stat.value}</span>
            <span className={styles.label}>{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
