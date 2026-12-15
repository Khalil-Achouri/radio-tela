import { useMemo, useRef, useState } from 'react';
import { newsCategories, newsItems } from '../../data/homeData.js';
import SectionHeading from './SectionHeading.jsx';
import NewsCard from './NewsCard.jsx';

export default function NewsSection() {
  const [activeCategory, setActiveCategory] = useState('Tout');
  const trackRef = useRef(null);

  const visibleNews = useMemo(() => {
    if (activeCategory === 'Tout') return newsItems;
    return newsItems.filter((news) => news.category === activeCategory);
  }, [activeCategory]);

  function scrollCards(direction) {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: direction * 300, behavior: 'smooth' });
  }

  return (
    <section className="news-section page-container" id="actualites">
      <SectionHeading
        title="Les dernières actualités"
        linkLabel="Voir toutes les actualités"
        linkHref="#actualites"
        controls={<CarouselControls onPrevious={() => scrollCards(-1)} onNext={() => scrollCards(1)} />}
      />

      <div className="category-filters" aria-label="Filtrer les actualités par catégorie">
        {newsCategories.map((category) => (
          <button
            type="button"
            key={category}
            className={`filter-chip${activeCategory === category ? ' filter-chip--active' : ''}`}
            aria-pressed={activeCategory === category}
            onClick={() => {
              setActiveCategory(category);
              if (trackRef.current) trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
            }}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="news-track" ref={trackRef}>
        {visibleNews.length > 0 ? visibleNews.map((news) => <NewsCard key={news.id} news={news} />) : (
          <p className="empty-state">Aucune actualité dans cette catégorie pour le moment.</p>
        )}
      </div>
    </section>
  );
}

function CarouselControls({ onPrevious, onNext }) {
  return (
    <div className="carousel-controls">
      <button type="button" onClick={onPrevious} aria-label="Faire défiler vers la gauche">←</button>
      <button type="button" onClick={onNext} aria-label="Faire défiler vers la droite">→</button>
    </div>
  );
}
