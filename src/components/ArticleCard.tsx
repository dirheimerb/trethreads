import Link from 'next/link'

interface ArticleCardProps {
  slug: string
  title: string
  excerpt: string
  date: string
  tag: string
  readTime: string
}

export default function ArticleCard({ slug, title, excerpt, date, tag, readTime }: ArticleCardProps) {
  return (
    <article role="listitem">
      <Link 
        href={`/article/${slug}`} 
        className="article-card article-card-link"
        aria-label={`Read article: ${title}`}
      >
        <div className="article-content">
          <div className="article-meta">
            <span className="article-date">{date}</span>
            <span className="article-tag" data-tag={tag}>
              {tag}
            </span>
          </div>
          <h3 className="article-title">{title}</h3>
          <p className="article-excerpt">{excerpt}</p>
          <span className="article-read-time">{readTime}</span>
        </div>
        <div className="article-thumbnail" aria-hidden="true">
          <span className="thumbnail-letter" data-tag={tag}>
            {tag.charAt(0)}
          </span>
        </div>
      </Link>
    </article>
  )
}