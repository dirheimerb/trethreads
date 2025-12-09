import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About | trethreads',
  description: 'Three threads: tech, relationships, politics. The things I can\'t stop thinking about.',
}

export default function AboutPage() {
  return (
    <div className="about-page">
      <header className="about-header">
        <h1 className="about-title">About trethreads</h1>
      </header>

      <div className="about-content">
        <p>
          Three threads: tech, relationships, politics. The things I can't stop thinking about, 
          woven together because they're more connected than we usually admit.
        </p>

        <p>
          Technology shapes how we relate to each other. Relationships are political. 
          Politics is personal. Pull on one thread, the others move.
        </p>

        <p>
          By day, I'm a software developer—enterprise integrations, modern web development, 
          the unsexy work that makes complex systems talk to each other. By night, I'm building 
          a co-parenting app, which has taught me as much about human coordination as any 
          distributed system ever could.
        </p>

        <p>
          I write because it helps me think. I publish because maybe it helps someone else think too. 
          These aren't hot takes designed to go viral. They're attempts to understand things that 
          don't have easy answers.
        </p>

        <p>
          I cross-post everything here and on Medium. Read wherever you prefer.
        </p>

        <div className="social-links">
          <a 
            href="https://medium.com/@yourusername" 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-link"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
            </svg>
            Medium
          </a>
          <a 
            href="https://twitter.com/yourusername" 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-link"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
            X / Twitter
          </a>
          <a 
            href="https://github.com/yourusername" 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-link"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </a>
        </div>
      </div>
    </div>
  )
}
