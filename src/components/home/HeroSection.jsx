import { useState } from 'react';
import { featuredStories } from '../../data/homeData.js';
import heroFestival from '../../assets/images/hero-festival.png';

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const story = featuredStories[activeIndex];

  function showNext() {
    setActiveIndex((index) => (index + 1) % featuredStories.length);
  }

  function showPrevious() {
    setActiveIndex((index) => (index - 1 + featuredStories.length) % featuredStories.length);
  }

  return (
    <section className="hero page-container" aria-label="À la une">
      <img
        src={heroFestival}
        alt=""
        className="hero-image"
      />
      <div className="hero-overlay" />
      <div className="hero-content" key={story.title}>
        <span className="hero-kicker">{story.category}</span>
        <h1>{story.title}</h1>
        <p className="hero-description">{story.description}</p>
        <p className="hero-meta">{story.date}<span>·</span>{story.topic}</p>
        <a className="primary-button" href="/actualite/1">
          Lire l’actualité <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className="hero-controls" aria-label="Choisir l’actualité à la une">
        <button className="hero-arrow" type="button" onClick={showPrevious} aria-label="Actualité précédente">‹</button>
        {featuredStories.map((item, index) => (
          <button
            key={item.title}
            type="button"
            className={`hero-dot${index === activeIndex ? ' hero-dot--active' : ''}`}
            aria-label={`Afficher l’actualité ${index + 1}`}
            aria-pressed={index === activeIndex}
            onClick={() => setActiveIndex(index)}
          />
        ))}
        <button className="hero-arrow" type="button" onClick={showNext} aria-label="Actualité suivante">›</button>
      </div>
    </section>
  );
}
