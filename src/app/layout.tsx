import type { Metadata } from 'next'
import Link from 'next/link'
import ThemeToggle from '@/components/ThemeToggle'
import './globals.css'

export const metadata: Metadata = {
  title: 'trethreads | Tech, Relationships & Politics',
  description: 'Three threads woven together. Essays on the things that shape how we build, connect, and govern.',
  openGraph: {
    title: 'trethreads',
    description: 'Tech, Relationships & Politics',
    url: 'https://trethreads.com',
    siteName: 'trethreads',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'trethreads',
    description: 'Tech, Relationships & Politics',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const currentYear = new Date().getFullYear()

  return (
    <html lang="en">
      <head>
        <link rel="alternate" type="application/rss+xml" title="trethreads RSS Feed" href="/rss.xml" />
      </head>
      <body>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <header className="header" role="banner">
          <div className="header-inner">
            <Link href="/" className="logo">
              tre<span className="logo-light">threads</span>
            </Link>
            <nav className="nav" role="navigation" aria-label="Main navigation">
              <Link href="/" className="nav-link">Articles</Link>
              <Link href="/about" className="nav-link">About</Link>
              <ThemeToggle />
            </nav>
          </div>
        </header>

        <main className="main" id="main-content" tabIndex={-1}>
          {children}
        </main>

        <footer className="footer" role="contentinfo">
          <div className="footer-inner">
            <p className="footer-text">
              © {currentYear} trethreads. All rights reserved.
            </p>
            <div className="footer-links">
              <a 
                href="https://medium.com/@yourusername" 
                target="_blank" 
                rel="noopener noreferrer"
                className="footer-link"
                aria-label="Visit us on Medium (opens in new tab)"
              >
                Medium
              </a>
              <a 
                href="https://twitter.com/yourusername" 
                target="_blank" 
                rel="noopener noreferrer"
                className="footer-link"
                aria-label="Follow us on Twitter (opens in new tab)"
              >
                Twitter
              </a>
              <a 
                href="https://github.com/yourusername" 
                target="_blank" 
                rel="noopener noreferrer"
                className="footer-link"
                aria-label="View our code on GitHub (opens in new tab)"
              >
                GitHub
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
