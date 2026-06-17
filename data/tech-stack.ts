export interface TechStackGroup {
  category: string;
  technologies: string[];
}

export const techStackGroups: TechStackGroup[] = [
  {
    category: "Frontend",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Backend",
    technologies: ["Node.js", "REST APIs", "tRPC"],
  },
  {
    category: "Database",
    technologies: ["PostgreSQL", "Redis", "Vector Databases"],
  },
  {
    category: "AI",
    technologies: ["OpenAI", "RAG Pipelines", "Vector Databases"],
  },
  {
    category: "DevOps",
    technologies: ["Docker", "Vercel", "CI/CD"],
  },
  {
    category: "Design",
    technologies: ["Figma", "Design Systems", "Framer Motion"],
  },
];
