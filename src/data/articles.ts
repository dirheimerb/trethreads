import { mediumUsername } from "@/lib/config"

export interface Article {
  slug: string
  title: string
  excerpt: string
  date: string
  tag: 'Tech' | 'Relationships' | 'Politics'
  readTime: string
  mediumUrl?: string
  content: string
}

export const articles: Article[] = [
  {
    slug: 'why-we-stopped-talking',
    title: 'Why We Stopped Talking to Each Other',
    excerpt: "The erosion of genuine conversation didn't happen overnight. It was a slow drift, aided by algorithms and our own worst impulses.",
    date: 'December 8, 2024',
    tag: 'Relationships',
    readTime: '6 min read',
    mediumUrl: `https://medium.com/${mediumUsername}/why-we-stopped-talking`,
    content: `
Something shifted in how we communicate, and most of us didn't notice until it was already gone.

I'm not talking about the obvious stuff—yes, we're all on our phones too much. That's been covered. What I'm interested in is subtler: the way we've lost the ability to sit with disagreement, to be curious about someone whose views don't match our own.

## The Comfort of Confirmation

We've optimized for agreement. Our feeds show us what we already believe. Our friend groups self-select for shared opinions. Even our dating apps filter for political compatibility before we've shared a single meal.

> "The algorithm doesn't want you uncomfortable. Discomfort means less engagement."

This feels safe. It feels efficient. But it's making us brittle.

## What We're Losing

Real relationships require friction. Not conflict for its own sake, but the productive tension of two different perspectives trying to understand each other. That's where intimacy lives—in the gap between "I see it this way" and "help me understand how you see it."

When we eliminate that gap preemptively, we're not protecting ourselves. We're stunting ourselves.

## Finding Our Way Back

The path forward isn't complicated, but it is uncomfortable. It means staying in conversations we'd rather exit. It means asking questions when we'd rather make points. It means treating curiosity as more valuable than being right.

I don't know if we'll choose that path. But I know what we lose if we don't.
    `
  },
  {
    slug: 'the-case-for-boring-technology',
    title: 'The Case for Boring Technology',
    excerpt: "In a field obsessed with the new, there's radical wisdom in choosing what already works.",
    date: 'December 1, 2024',
    tag: 'Tech',
    readTime: '7 min read',
    mediumUrl: `https://medium.com/${mediumUsername}/boring-technology`,
    content: `
Every few months, a new framework promises to change everything. And every few months, I watch teams rewrite working systems to chase that promise.

I've been guilty of it too. The pull of the new is strong in our industry. But I've learned something over years of shipping software: boring is a feature, not a bug.

## The Hidden Cost of Shiny

New technology carries debt you can't see on day one. The documentation is sparse. The edge cases are undiscovered. The community knowledge that helps you debug at 2am doesn't exist yet.

When you choose something proven, you're not just choosing the technology. You're choosing the thousands of Stack Overflow answers, the battle-tested patterns, the engineers who've already made your mistakes.

## When New Makes Sense

I'm not arguing for stagnation. Sometimes new tools solve problems that old tools genuinely can't. The question is whether your problem is actually that problem, or whether you're inventing complexity to justify the interesting choice.

> "The best technology decision is often the most boring one you can get away with."

## A Framework for Choosing

Before adopting something new, I ask three questions:

1. What specific problem does this solve that my current tools can't?
2. Who will maintain this in two years, and will they thank me?
3. Am I excited because it's better, or because it's new?

The third question is the hardest to answer honestly. But it's the most important one.
    `
  },
  {
    slug: 'democracy-requires-losing',
    title: 'Democracy Requires Losing',
    excerpt: "We've forgotten that accepting defeat is not weakness—it's the entire point.",
    date: 'November 24, 2024',
    tag: 'Politics',
    readTime: '8 min read',
    mediumUrl: `https://medium.com/${mediumUsername}/democracy-requires-losing`,
    content: `
Here's an uncomfortable truth: democracy only works if roughly half the country is disappointed after every election.

That's not a flaw. It's the design. And we've lost sight of why it matters.

## The Bargain We Made

Democratic governance is a bargain. We agree to pursue power through votes instead of violence, and in exchange, we accept that sometimes—often—we won't get what we want. The system's legitimacy depends on losers accepting the outcome, not because they're happy about it, but because they trust the process.

When that trust breaks, the bargain breaks with it.

## Why Losing Got Harder

Several things changed. Media fragmentation means we rarely encounter the other side's best arguments. Geographic sorting means we rarely know people who voted differently. And political identity became personal identity—losing an election now feels like losing yourself.

> "When your politics become your identity, compromise becomes self-betrayal."

## The Way Forward

I don't have a clean solution. But I know it starts with lowering the stakes we've artificially raised. Not every election is an existential crisis. Not every policy disagreement is a moral emergency. Sometimes your side loses, and life goes on, and you try again next time.

That's not cynicism. That's the system working as intended.
    `
  },
  {
    slug: 'co-parenting-across-the-divide',
    title: 'Co-Parenting Across the Divide',
    excerpt: 'What raising kids with an ex taught me about cooperation with people you disagree with.',
    date: 'November 15, 2024',
    tag: 'Relationships',
    readTime: '9 min read',
    mediumUrl: `https://medium.com/${mediumUsername}/co-parenting-across-divide`,
    content: `
My ex and I don't agree on much anymore. Different values, different priorities, different visions for how life should work. We ended our marriage because those gaps became unbridgeable.

But we still have kids together. And kids don't care about your ideological differences.

## The Forced Collaboration

Co-parenting is an exercise in radical pragmatism. You can't ghost someone who shares custody. You can't unfollow them. You have to keep showing up, keep communicating, keep finding workable solutions with someone you chose to stop building a life with.

It's the opposite of how we handle disagreement everywhere else in modern life.

## What I've Learned

Three years in, I've learned things about cooperation that I couldn't have learned any other way:

**Separate the person from the position.** My ex isn't wrong about everything just because we disagree on big things. Sometimes she's right, and I have to be able to see that.

**Optimize for the outcome, not the argument.** I don't need to win. I need my kids to thrive. Those are different things.

**Good faith is a choice you make, not something you wait to receive.** I can't control whether she approaches me generously. I can only control whether I approach her that way.

> "The skills that make co-parenting work are the same skills our society has forgotten."

## The Broader Lesson

I think a lot about how different our discourse would be if we approached political opponents the way decent co-parents approach each other. Not with agreement. Not even with warmth. But with a recognition that we're stuck with each other, and we have shared stakes in outcomes bigger than our disagreement.

We don't have to like each other. We just have to keep showing up.
    `
  },
  {
    slug: 'why-i-left-big-tech',
    title: 'Why I Left Big Tech',
    excerpt: 'The money was good. The work was meaningless. Something had to give.',
    date: 'November 1, 2024',
    tag: 'Tech',
    readTime: '10 min read',
    mediumUrl: `https://medium.com/${mediumUsername}/why-i-left-big-tech`,
    content: `
I spent years at companies you've heard of, working on products used by millions. The compensation was excellent. The problems were technically interesting. By most measures, I'd made it.

I left anyway.

## The Meaning Problem

Here's what they don't tell you about big tech: scale can make work feel less meaningful, not more. When your contribution is a rounding error on a rounding error of a massive system, it's hard to feel like you matter.

I fixed bugs that affected millions of users, and I felt nothing. I shipped features that drove metrics, and I couldn't explain why those metrics mattered. The work was fine. It just didn't feel like mine.

## The Optimization Trap

Big tech optimizes relentlessly. That's its superpower and its curse. Everything becomes a metric to improve. And when you're inside that machine long enough, you start optimizing yourself—your career, your output, your life—without asking what you're optimizing for.

> "I was climbing efficiently. I just wasn't sure I was on the right mountain."

## What I Do Now

I work on smaller things now. Enterprise software that maybe a few thousand people will ever use. A side project that might never launch. The scale is laughably small compared to before.

But I can see the humans on the other side. I can explain why the work matters in terms that don't require a dashboard. And for the first time in years, I'm building things that feel like mine.

The money is worse. Everything else is better.
    `
  }
]

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find(article => article.slug === slug)
}

export function getAllSlugs(): string[] {
  return articles.map(article => article.slug)
}

export function addUsernameToMediumUrl(article: Article): Article {
  if (article.mediumUrl && article.mediumUrl.includes('@yourusername')) {
    return {
      ...article,
      mediumUrl: article.mediumUrl.replace('@yourusername', mediumUsername)
    }
  }
  return article
}
