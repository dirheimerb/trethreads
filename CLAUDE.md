# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development
npm run dev         # Start Next.js development server at http://localhost:3000

# Build & Production
npm run build       # Create optimized production build
npm start           # Run production server

# Code Quality
npm run lint        # Run ESLint to check code quality

# If using pnpm (recommended):
pnpm dev / pnpm build / pnpm start / pnpm lint
```

## Architecture Overview

This is a **Next.js 15 personal blog** with static site generation, focused on three topics: Tech, Relationships, and Politics.

### Content Architecture
- **Articles are code**: All articles live in `src/data/articles.ts` as TypeScript objects (not separate Markdown files)
- **Static Generation**: Articles are pre-rendered at build time for optimal performance
- **Dynamic Routes**: Individual articles use the `/article/[slug]` pattern

### Key Design Decisions
1. **No CMS/Database**: Content is managed directly in code for simplicity
2. **Single CSS File**: All styles in `src/app/globals.css` using CSS custom properties
3. **No Component Library**: Custom components only (though `/src/components/` is currently empty)
4. **Markdown Rendering**: Uses `react-markdown` with GitHub Flavored Markdown support

### Styling System
- **Color-coded tags**: Tech (blue), Relationships (red), Politics (green)
- **Typography**: Cormorant Garamond (headings), Sora (body), JetBrains Mono (code)
- **Theme Variables**: Defined in `:root` of globals.css (--color-ink, --color-paper, etc.)

### Deployment
- Configured for **Vercel** with `output: 'standalone'` in next.config.ts
- Static exports supported for other hosting platforms

### Future Considerations
- Test framework not yet configured - consider Jest + React Testing Library if needed
- Components directory exists but unused - extract reusable components here as the blog grows
- Currently no image optimization setup - add images to `/public` and use Next.js Image component

### Social Links
Currently all social links point to placeholder URLs (@yourusername). Update these in:
- `src/app/layout.tsx` (footer)
- `src/app/about/page.tsx` (social buttons)