import type { Metadata } from 'next'
import Link from 'next/link'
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
      <body>
        <header className="header">
          <div className="header-inner">
            <Link href="/" className="logo">
              tre<span className="logo-light">threads</span>
            </Link>
            <nav className="nav">
              <Link href="/" className="nav-link">Articles</Link>
              <Link href="/about" className="nav-link">About</Link>
            </nav>
          </div>
        </header>

        <main className="main">
          {children}
        </main>

        <footer className="footer">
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
              >
                Medium
              </a>
              <a 
                href="https://twitter.com/yourusername" 
                target="_blank" 
                rel="noopener noreferrer"
                className="footer-link"
              >
                Twitter
              </a>
              <a 
                href="https://github.com/yourusername" 
                target="_blank" 
                rel="noopener noreferrer"
                className="footer-link"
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
