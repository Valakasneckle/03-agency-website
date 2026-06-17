export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "building-rag-pipelines-production",
    title: "Building RAG Pipelines for Production SaaS",
    excerpt:
      "How to design retrieval-augmented generation systems that handle real document volumes, low-latency queries, and reliable structured outputs.",
    category: "AI Engineering",
    date: "2026-03-12",
    readTime: "8 min read",
    author: "VectorForge Team",
  },
  {
    slug: "nextjs-saas-architecture-2026",
    title: "Next.js SaaS Architecture Patterns for 2026",
    excerpt:
      "App Router, server components, and type-safe APIs — a practical guide to structuring multi-tenant SaaS platforms that scale.",
    category: "Architecture",
    date: "2026-02-28",
    readTime: "10 min read",
    author: "VectorForge Team",
  },
  {
    slug: "marketplace-stripe-connect-guide",
    title: "Marketplace Payments with Stripe Connect",
    excerpt:
      "Split payments, provider onboarding, and webhook-driven booking flows for two-sided marketplace platforms.",
    category: "Marketplaces",
    date: "2026-01-15",
    readTime: "7 min read",
    author: "VectorForge Team",
  },
];
