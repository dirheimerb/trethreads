import Link from 'next/link'
import { articles } from '@/data/articles'

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1 className="hero-title">Tech, Relationships<br />& Politics</h1>
        <p className="hero-subtitle">
          Three threads woven together. Essays on the things that shape how we build, connect, and govern.
        </p>
      </section>

      <section className="articles-section">
        <p className="section-label">Latest Articles</p>
        <div>
          {articles.map((article) => (
            <Link 
              key={article.slug} 
              href={`/article/${article.slug}`} 
              className="article-card"
            >
              <div className="article-content">
                <div className="article-meta">
                  <span className="article-date">{article.date}</span>
                  <span className="article-tag" data-tag={article.tag}>
                    {article.tag}
                  </span>
                </div>
                <h2 className="article-title">{article.title}</h2>
                <p className="article-excerpt">{article.excerpt}</p>
                <span className="article-read-time">{article.readTime}</span>
              </div>
              <div className="article-thumbnail">
                <span className="thumbnail-letter" data-tag={article.tag}>
                  {article.tag.charAt(0)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
