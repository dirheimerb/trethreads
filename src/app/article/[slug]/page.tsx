import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { getArticleBySlug, getAllSlugs } from '@/data/articles'
import ReadingProgress from '@/components/ReadingProgress'
import CodeBlock from '@/components/CodeBlock'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = getAllSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  
  if (!article) {
    return { title: 'Article Not Found | trethreads' }
  }

  return {
    title: `${article.title} | trethreads`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      publishedTime: article.date,
      tags: [article.tag],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
    },
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = getArticleBySlug(slug)

  if (!article) {
    notFound()
  }

  return (
    <>
      <ReadingProgress />
      <article className="article-page">
        <Link href="/" className="back-link">
          ← Back to articles
        </Link>

      <header className="article-header">
        <div className="article-meta">
          <span className="article-date">{article.date}</span>
          <span className="article-tag" data-tag={article.tag}>
            {article.tag}
          </span>
          <span className="article-read-time">{article.readTime}</span>
        </div>
        <h1 className="article-title">{article.title}</h1>
        <p className="article-excerpt">{article.excerpt}</p>
      </header>

      <div className="article-body">
        <ReactMarkdown 
          remarkPlugins={[remarkGfm]}
          components={{
            code: CodeBlock
          }}
        >
          {article.content}
        </ReactMarkdown>
      </div>

      {article.mediumUrl && (
        <a 
          href={article.mediumUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="medium-link"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
          </svg>
          Read on Medium
        </a>
      )}
      </article>
    </>
  )
}
