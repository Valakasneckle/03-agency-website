export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  outcome: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We start with a structured kickoff to understand your business model, user needs, and technical requirements.",
    outcome: "Clear project scope and success criteria within 48 hours.",
  },
  {
    number: "02",
    title: "Product Strategy",
    description:
      "We define product priorities, user journeys, and technical constraints before design or development begins.",
    outcome: "Aligned roadmap with milestones and measurable outcomes.",
  },
  {
    number: "03",
    title: "UI/UX Design",
    description:
      "Our team designs the system architecture and interface in parallel. You review mockups before code is written.",
    outcome: "Approved design direction and component structure.",
  },
  {
    number: "04",
    title: "Development",
    description:
      "We work in 2-week sprints with weekly demos. You always see working software, not slide decks.",
    outcome: "Incremental delivery with transparent progress updates.",
  },
  {
    number: "05",
    title: "Testing",
    description:
      "Every feature is tested, Lighthouse-audited, and reviewed for security before shipping.",
    outcome: "Production-ready quality with 95+ Lighthouse scores.",
  },
  {
    number: "06",
    title: "Deployment",
    description:
      "We deploy to your infrastructure, configure monitoring, and ensure a smooth production launch.",
    outcome: "Live product with documentation and handover support.",
  },
  {
    number: "07",
    title: "Iteration",
    description:
      "Post-launch, we refine based on user feedback, analytics, and business priorities.",
    outcome: "Continuous improvement aligned with growth goals.",
  },
];
