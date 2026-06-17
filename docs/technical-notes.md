# Technical Notes

## Frontend Architecture

The project uses Next.js App Router with a component-driven architecture. Pages compose section and agency components, which in turn use shared UI primitives. Content is separated into static data files, keeping presentation logic clean and maintainable.

## App Routing

| Route | Page |
|---|---|
| `/` | Home |
| `/services` | Services |
| `/case-studies` | Case studies listing |
| `/case-studies/[slug]` | Case study detail |
| `/about` | About |
| `/blog` | Blog listing |
| `/blog/[slug]` | Blog post detail |
| `/contact` | Contact |

The root layout wraps all pages with Navbar and Footer. Individual pages export metadata for SEO.

## Data Structure

```
data/
├── services.ts
├── case-studies.ts
├── process.ts
├── tech-stack.ts
├── testimonials.ts
└── blog.ts
```

Each data file exports typed interfaces and content arrays. Pages import directly from `data/` or via re-exports in `lib/` for backward compatibility.

## Component Structure

```
components/
├── layout/
│   ├── Navbar.tsx
│   └── Footer.tsx
├── sections/
│   ├── Hero.tsx
│   ├── Services.tsx
│   ├── CaseStudies.tsx
│   ├── Process.tsx
│   ├── TechStack.tsx
│   ├── Testimonials.tsx
│   ├── BlogPreview.tsx
│   └── ContactCTA.tsx
├── agency/
│   ├── ServiceCard.tsx
│   ├── CaseStudyCard.tsx
│   ├── ProcessStep.tsx
│   ├── TechStackGrid.tsx
│   ├── ContactForm.tsx
│   └── BlogCard.tsx
└── ui/
    ├── Button.tsx
    ├── Card.tsx
    ├── Badge.tsx
    ├── Section.tsx
    ├── Input.tsx
    ├── Textarea.tsx
    ├── Select.tsx
    └── FadeIn.tsx
```

## Styling

Tailwind CSS v4 with custom design tokens defined in `globals.css` and `tailwind.config.ts`. Utility classes handle typography scale, section spacing, gradient text, hero glow effects, and card hover states.

## Animations

Framer Motion powers hero entry animations, scroll-triggered section reveals via `FadeIn`, and staggered grid animations via `StaggerContainer` and `StaggerItem`. Animations are subtle and viewport-triggered to avoid performance issues.

## Responsiveness

Mobile-first layout with responsive grids (1 → 2 → 3 columns), collapsible mobile navigation, and flexible typography using `clamp()` for display headings.

## Deployment

The site is deployed on Vercel with default Next.js settings. See [architecture/deployment.md](../architecture/deployment.md) for the full deployment workflow.
