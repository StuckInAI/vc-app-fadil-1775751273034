import styles from './page.module.css';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import StatsBar from '../components/StatsBar';
import StartupsSection from '../components/StartupsSection';
import EventsSection from '../components/EventsSection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.main}>
        <HeroSection />
        <StatsBar />
        <StartupsSection />
        <EventsSection />
      </main>
      <Footer />
    </div>
  );
}
