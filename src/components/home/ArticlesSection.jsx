import { useRef } from 'react';
import { latestArticles } from '../../data/homeData.js';
import SectionHeading from './SectionHeading.jsx';
import ArticleCard from './ArticleCard.jsx';



export default function ArticlesSection() {
  
  const trackRef = useRef(null);

  function scrollCards(direction) {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: direction * 360, behavior: 'smooth' });
  }

  return (
    <section className="articles-section" id="articles">
      <div className="page-container">
        <SectionHeading
          title="Nos derniers articles"
          subtitle="Des histoires, des visages, et un autre regard sur notre région."
          linkLabel="Tous les articles"
          linkHref="/articles"
          controls={<div className="carousel-controls"><button type="button" onClick={() => scrollCards(-1)} aria-label="Articles précédents">←</button><button type="button" onClick={() => scrollCards(1)} aria-label="Articles suivants">→</button></div>}
        />
        <div className="articles-track" ref={trackRef}>
          {latestArticles.map((article) => <ArticleCard key={article.id} article={article} />)}
        </div>
      </div>
    </section>
  );
}
