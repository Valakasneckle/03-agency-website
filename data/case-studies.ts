export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  category: string;
  previewDescription: string;
  problem: string;
  solution: string;
  architecture: string;
  stack: string[];
  result: string;
  results: string[];
  timeline: string;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "docuflow-ai",
    title: "AI Document Automation Platform",
    client: "Luminary Health",
    category: "AI SaaS",
    previewDescription:
      "An AI-powered document processing platform that automates extraction, classification, and routing of medical intake forms — reducing manual data entry by 94%.",
    problem:
      "The intake team was manually processing 800+ patient documents per day across 12 different form types. Each document required an average of 8 minutes of manual data entry, resulting in delays, errors, and significant staff burnout.",
    solution:
      "We built a multi-stage AI pipeline using GPT-4 Vision to classify and extract structured data from uploaded documents. A custom extraction schema was developed for each form type, with human-in-the-loop review for low-confidence extractions.",
    architecture:
      "Documents upload via signed URLs. A Postgres-backed job queue processes each document asynchronously. A Next.js dashboard shows real-time processing status via Server-Sent Events.",
    stack: ["Next.js", "TypeScript", "OpenAI", "PostgreSQL", "Redis", "Docker", "Vercel"],
    result: "94% reduction in manual data entry with ROI achieved in 11 weeks.",
    results: [
      "94% reduction in manual data entry time",
      "Processing time per document: 8 min → 28 seconds",
      "99.2% extraction accuracy on typed forms",
      "$340,000 annual cost saving from reduced staff hours",
    ],
    timeline: "10 weeks from kickoff to production",
    testimonial: {
      quote:
        "VectorForge took our vague idea and turned it into a polished AI product in 8 weeks. The quality of the code and the UX is something we've never seen from a freelance team before.",
      author: "Sarah Chen",
      role: "CEO, Luminary Health",
    },
  },
  {
    slug: "nearwork-marketplace",
    title: "Marketplace for Local Services",
    client: "NearWork Inc.",
    category: "Marketplace",
    previewDescription:
      "A two-sided marketplace connecting homeowners with local service providers — featuring instant booking, Stripe Connect payments, and Algolia-powered search.",
    problem:
      "The local services market is fragmented across informal channels. The founders needed a trusted, bookable platform where providers could build verified profiles and homeowners could find, compare, and book in under 3 minutes.",
    solution:
      "We rebuilt the platform on Next.js with multi-tenant architecture, Algolia-powered geo-search, Stripe Connect payment splits, and a review system with verified-completion gates.",
    architecture:
      "Next.js App Router with server components for SEO-critical pages. Algolia indexes sync via database hooks. Stripe Connect webhooks update booking status. PostgreSQL with PostGIS for geolocation.",
    stack: ["Next.js", "TypeScript", "Algolia", "Stripe Connect", "PostgreSQL", "Vercel"],
    result: "34% increase in conversion with $220k GMV per month at launch.",
    results: [
      "0 to 1,200 active providers in first 90 days",
      "Average booking completion rate: 78%",
      "34% increase in conversion vs. old MVP",
      "Platform handling $220k GMV per month at launch",
    ],
    timeline: "14 weeks from discovery to launch",
    testimonial: {
      quote:
        "They rebuilt our entire marketplace from scratch using Next.js and Stripe Connect. The new platform handles 10x the traffic and our conversion rate went up 34%.",
      author: "Marcus Keller",
      role: "Founder, NearWork",
    },
  },
  {
    slug: "pipelinepro-crm",
    title: "CRM for Sales Teams",
    client: "FusionLeads",
    category: "CRM / Internal Tools",
    previewDescription:
      "A custom CRM replacing three separate SaaS tools — featuring a Kanban pipeline, AI-assisted deal notes, and real-time team analytics.",
    problem:
      "A 12-person sales team was juggling HubSpot, Notion, and spreadsheets to track deals and follow-ups. Data was siloed, leadership had no reliable pipeline view, and monthly SaaS spend was $3,400.",
    solution:
      "We mapped their exact sales process in a discovery workshop, then built a purpose-built CRM with drag-and-drop Kanban, GPT-4 call summarization, and automated email sequences triggered by deal stage transitions.",
    architecture:
      "Next.js App Router with type-safe API layer. PostgreSQL for persistence. Real-time updates via Postgres change notifications. OpenAI for transcription and summarization.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "OpenAI", "Redis", "Docker"],
    result: "Replaced 3 SaaS tools, saving $3,400/month with 22% higher close rate.",
    results: [
      "Replaced 3 SaaS tools, saving $3,400/month",
      "100% team adoption within 2 weeks of launch",
      "Deal close rate improved 22% in first quarter",
      "Pipeline visibility score: 4/10 → 9/10 in internal survey",
    ],
    timeline: "12 weeks from discovery to rollout",
    testimonial: {
      quote:
        "The CRM they built replaced three separate SaaS tools and cut our monthly software spend by $3,400. It's perfectly tailored to how our sales team works.",
      author: "Priya Sharma",
      role: "VP Sales, FusionLeads",
    },
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
