import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="about-page" style={{ textAlign: 'center' }}>
      <header className="about-header">
        <h1 className="about-title">404</h1>
      </header>
      <div className="about-content">
        <p>This page doesn't exist.</p>
        <p style={{ marginTop: '2rem' }}>
          <Link href="/" className="social-link">
            ← Back to articles
          </Link>
        </p>
      </div>
    </div>
  )
}
