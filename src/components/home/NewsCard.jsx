const badgeTone = {
  Sport: 'blue',
  Culture: 'wine',
  'Vie locale': 'navy',
  Économie: 'green',
  International: 'blue',
};

export default function NewsCard({ news }) {
  return (
    <article className="news-card">
      <a className="news-card-image-link" href={`/actualite/${news.id}`} aria-label={`Lire : ${news.title}`}>
        <img
          src={news.image}
          alt={news.title}
          className="news-card-image"
        />
        <span className={`category-badge category-badge--${badgeTone[news.category] || 'navy'}`}>{news.category}</span>
      </a>
      <div className="news-card-body">
        <h3><a href={`/actualite/${news.id}`}>{news.title}</a></h3>
        <p className="card-meta">{news.date}<span>·</span>{news.readingTime}</p>
      </div>
    </article>
  );
}
