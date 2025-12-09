# trethreads

A personal blog about tech, relationships, and politics. Built with Next.js 15 and the App Router.

**Live at:** [trethreads.com](https://trethreads.com)

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📝 Adding New Articles

Edit `src/data/articles.ts` to add your articles:

```typescript
{
  slug: 'my-new-article',           // URL-friendly identifier
  title: 'My Article Title',
  excerpt: 'A brief description...',
  date: 'December 9, 2024',
  tag: 'Tech',                      // Tech, Relationships, or Politics
  readTime: '5 min read',
  mediumUrl: 'https://medium.com/@yourusername/my-article',
  content: `
    Your markdown content here...
    
    ## Supports Markdown
    
    - Lists
    - **Bold** and *italic*
    - \`code\` and code blocks
    - > Blockquotes
  `
}
```

## 🎨 Customization

### Social Links
Update links in:
- `src/app/layout.tsx` (footer)
- `src/app/about/page.tsx` (social buttons)

### Colors & Typography
Edit CSS variables in `src/app/globals.css`:
```css
:root {
  --color-ink: #1a1a1a;
  --color-paper: #faf9f7;
  --color-accent: #c44536;
  --color-tech: #2563eb;
  --color-relationships: #dc2626;
  --color-politics: #059669;
}
```

### Metadata
Update site metadata in `src/app/layout.tsx`

## 🌐 Deploy to Vercel

```bash
npx vercel --prod
```

Or connect your GitHub repo at [vercel.com/new](https://vercel.com/new) for automatic deployments.

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout (header, footer)
│   ├── page.tsx            # Home page (article listing)
│   ├── globals.css         # All styles
│   ├── not-found.tsx       # 404 page
│   ├── about/
│   │   └── page.tsx        # About page
│   └── article/
│       └── [slug]/
│           └── page.tsx    # Individual article (dynamic route)
└── data/
    └── articles.ts         # Your articles go here!
```

## ✨ Features

- **Next.js 15** with App Router
- **Static Generation** - Articles are pre-rendered at build time
- **SEO Optimized** - Automatic meta tags for each article
- **Color-coded Tags** - Blue (Tech), Red (Relationships), Green (Politics)
- **Markdown Support** - Write articles in markdown
- **Medium Links** - Link back to your Medium posts
- **Responsive Design** - Looks great on all devices

## 🔗 Medium Cross-Posting Workflow

1. Write and publish on Medium
2. Copy content to `articles.ts`
3. Add the Medium URL for the "Read on Medium" link
4. Deploy - both versions now live!

---

*tre* = Italian for three. Three threads woven together.
