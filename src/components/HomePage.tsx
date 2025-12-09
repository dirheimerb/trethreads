'use client'

import { useState, useMemo } from 'react'
import { articles } from '@/data/articles'
import ArticleCard from '@/components/ArticleCard'
import SearchBar from '@/components/SearchBar'

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredArticles = useMemo(() => {
    if (!searchQuery) return articles

    const query = searchQuery.toLowerCase()
    return articles.filter(article => 
      article.title.toLowerCase().includes(query) ||
      article.excerpt.toLowerCase().includes(query) ||
      article.content.toLowerCase().includes(query) ||
      article.tag.toLowerCase().includes(query)
    )
  }, [searchQuery])

  return (
    <>
      <section className="hero" aria-label="Welcome message">
        <h1 className="hero-title">Tech, Relationships<br />& Politics</h1>
        <p className="hero-subtitle">
          Three threads woven together. Essays on the things that shape how we build, connect, and govern.
        </p>
      </section>

      <section className="articles-section" aria-labelledby="articles-heading">
        <h2 id="articles-heading" className="section-label">Latest Articles</h2>
        
        <SearchBar onSearch={setSearchQuery} />
        
        <div role="list">
          {filteredArticles.length > 0 ? (
            filteredArticles.map((article) => (
              <ArticleCard key={article.slug} {...article} />
            ))
          ) : (
            <p className="no-results">No articles found matching "{searchQuery}"</p>
          )}
        </div>
      </section>
    </>
  )
}