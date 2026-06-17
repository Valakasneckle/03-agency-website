import {
  Brain,
  Globe,
  Database,
  ShoppingBag,
  Store,
  Server,
  Paintbrush,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  benefits: string[];
}

export const services: Service[] = [
  {
    icon: Brain,
    title: "AI SaaS Development",
    description:
      "Production-ready AI products with LLM integrations, RAG pipelines, document automation, and agentic workflows built for real business volume.",
    benefits: [
      "LLM integration (OpenAI, Anthropic)",
      "RAG pipelines with vector databases",
      "Structured output validation",
      "AI workflow automation",
    ],
  },
  {
    icon: Globe,
    title: "Full-Stack Web Applications",
    description:
      "High-performance web applications on Next.js and TypeScript, designed for scale, SEO, and long-term maintainability.",
    benefits: [
      "Next.js App Router architecture",
      "REST and tRPC API design",
      "Real-time features",
      "Authentication and authorization",
    ],
  },
  {
    icon: Database,
    title: "CRM and Internal Tools",
    description:
      "Custom business tools that replace bloated SaaS stacks and match how your team actually works.",
    benefits: [
      "Pipeline and Kanban management",
      "Workflow automation",
      "Role-based access control",
      "Analytics dashboards",
    ],
  },
  {
    icon: ShoppingBag,
    title: "Marketplace Platforms",
    description:
      "Two-sided marketplaces with payment splits, seller management, reviews, and geolocation search.",
    benefits: [
      "Stripe Connect split payments",
      "Algolia-powered search",
      "Seller dashboards",
      "Review and verification systems",
    ],
  },
  {
    icon: Store,
    title: "E-commerce Websites",
    description:
      "High-converting storefronts and product catalogs with optimized checkout flows and performance-first architecture.",
    benefits: [
      "Product catalog management",
      "Checkout optimization",
      "Payment integration",
      "Conversion-focused UX",
    ],
  },
  {
    icon: Server,
    title: "DevOps and Deployment",
    description:
      "Production-grade infrastructure with CI/CD pipelines, containerization, monitoring, and zero-downtime deployments.",
    benefits: [
      "CI/CD with GitHub Actions",
      "Docker containerization",
      "Vercel and AWS deployment",
      "Uptime monitoring and alerting",
    ],
  },
  {
    icon: Paintbrush,
    title: "UI/UX Engineering",
    description:
      "Design systems, component libraries, and pixel-perfect implementations from Figma to production.",
    benefits: [
      "Tailwind CSS design systems",
      "Framer Motion animations",
      "Accessible component libraries",
      "Lighthouse performance audits",
    ],
  },
  {
    icon: Workflow,
    title: "Automation Systems",
    description:
      "Business process automation, integrations, and workflow engines that reduce manual work and operational overhead.",
    benefits: [
      "Workflow orchestration",
      "Third-party API integrations",
      "Scheduled jobs and triggers",
      "Notification and alert systems",
    ],
  },
];
