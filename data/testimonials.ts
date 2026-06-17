export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "VectorForge took our vague idea and turned it into a polished AI product in 8 weeks. The quality of the code and the UX is something we've never seen from a freelance team before.",
    author: "Sarah Chen",
    role: "CEO",
    company: "Luminary Health",
    avatar: "SC",
  },
  {
    quote:
      "They rebuilt our entire marketplace from scratch using Next.js and Stripe Connect. The new platform handles 10x the traffic and our conversion rate went up 34%.",
    author: "Marcus Keller",
    role: "Founder",
    company: "NearWork",
    avatar: "MK",
  },
  {
    quote:
      "The CRM they built replaced three separate SaaS tools and cut our monthly software spend by $3,400. It's perfectly tailored to how our sales team works.",
    author: "Priya Sharma",
    role: "VP Sales",
    company: "FusionLeads",
    avatar: "PS",
  },
];
