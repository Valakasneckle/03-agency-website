import CaseStudyCard from "@/components/agency/CaseStudyCard";
import FadeIn, { StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import Section from "@/components/ui/Section";
import { caseStudies } from "@/data/case-studies";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CaseStudies() {
  return (
    <Section variant="alt" animate={false}>
      <FadeIn className="mb-12">
        <span className="section-tag mb-4 block w-fit">Our work</span>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="text-display-md max-w-xl text-white">
            Real products, <span className="gradient-text">real results</span>
          </h2>
          <Link
            href="/case-studies"
            className="flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-brand-400 transition-colors hover:text-brand-300"
          >
            All case studies <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </FadeIn>

      <StaggerContainer className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {caseStudies.map((study) => (
          <StaggerItem key={study.slug}>
            <CaseStudyCard {...study} />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}
