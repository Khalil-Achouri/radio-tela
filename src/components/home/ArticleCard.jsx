export default function ArticleCard({ article }) {
  return (
    <article className="article-card">
      <a href={`/article/${article.id}`} className="article-card-image-link" aria-label={`Lire : ${article.title}`}>
        <img src={article.image} alt={article.title} className="article-card-image" />
      </a>
      <div className="article-card-content">
        <span className="article-category">{article.category}</span>
        <h3><a href={`/article/${article.id}`}>{article.title}</a></h3>
        <p className="article-excerpt">{article.excerpt}</p>
        <div className="article-author">
          <span className={`author-avatar author-avatar--${article.tone}`} aria-hidden="true">{article.initials}</span>
          <span className="author-details"><strong>{article.author}</strong><small>{article.date}</small></span>
        </div>
      </div>
    </article>
  );
}
