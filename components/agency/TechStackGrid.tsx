import Card from "@/components/ui/Card";
import { techStackGroups } from "@/data/tech-stack";

export default function TechStackGrid() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {techStackGroups.map((group) => (
        <Card key={group.category}>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-brand-300">
            {group.category}
          </h3>
          <div className="flex flex-wrap gap-2">
            {group.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-zinc-800 bg-zinc-950/60 px-3 py-1.5 text-sm text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}
