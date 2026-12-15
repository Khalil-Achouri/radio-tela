import Header from '../components/shared/Header.jsx';
import Footer from '../components/shared/Footer.jsx';
import HeroSection from '../components/home/HeroSection.jsx';
import NewsSection from '../components/home/NewsSection.jsx';
import ArticlesSection from '../components/home/ArticlesSection.jsx';

export default function HomePage() {
  return (
    <div id="accueil" className="site-shell">
      <Header />
      <main>
        <div className="topline page-container">
          <p>La voix de notre région, chaque jour.</p>
          <div className="radio-live">
            <span className="live-icon" aria-hidden="true">▶</span>
            <strong>EN DIRECT</strong>
            <span>Le son de Thala</span>
          </div>
        </div>
        <HeroSection />
        <NewsSection />
        <ArticlesSection />
      </main>
      <Footer />
    </div>
  );
}
