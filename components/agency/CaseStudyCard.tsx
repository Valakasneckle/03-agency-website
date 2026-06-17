import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import { CaseStudy } from "@/data/case-studies";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

type CaseStudyCardProps = Pick<
  CaseStudy,
  "slug" | "title" | "client" | "category" | "previewDescription" | "results" | "stack"
>;

export default function CaseStudyCard({
  slug,
  title,
  client,
  category,
  previewDescription,
  results,
  stack,
}: CaseStudyCardProps) {
  return (
    <Link href={`/case-studies/${slug}`} className="block h-full">
      <Card hover className="flex h-full flex-col">
        <div className="mb-4">
          <Badge>{category}</Badge>
        </div>

        <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-600">
          {client}
        </p>
        <h3 className="mb-2.5 text-[17px] font-semibold leading-snug tracking-tight text-white">
          {title}
        </h3>
        <p className="mb-4 flex-1 text-[13.5px] leading-relaxed text-zinc-500">
          {previewDescription}
        </p>

        <div className="mb-4 flex flex-col gap-1.5">
          {results.slice(0, 2).map((result) => (
            <div key={result} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-500" />
              <span className="text-[13px] text-zinc-300">{result}</span>
            </div>
          ))}
        </div>

        <div className="mb-4 flex flex-wrap gap-1.5">
          {stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-zinc-800/60 px-2 py-0.5 font-mono text-[11.5px] text-zinc-400"
            >
              {tech}
            </span>
          ))}
        </div>

        <span className="mt-auto inline-flex items-center gap-1.5 text-[13px] font-medium text-brand-300">
          View case study <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </Card>
    </Link>
  );
}
