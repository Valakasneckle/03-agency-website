import CaseStudyCard from "@/components/agency/CaseStudyCard";
import FadeIn, { StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { caseStudies } from "@/data/case-studies";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Real products, real results. Explore how VectorForge Studio has shipped AI SaaS platforms, marketplaces, and CRMs for ambitious founders.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="page-hero bg-hero-glow">
        <div className="page-container">
          <FadeIn>
            <span className="section-tag mb-6 inline-block">Our work</span>
            <h1 className="text-display-xl mb-5 max-w-xl text-white">
              Real products, <span className="gradient-text">real results</span>
            </h1>
            <p className="text-body-lg max-w-lg">
              Every case study documents the problem we were handed, the architecture we
              chose, and the measurable outcomes delivered.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="page-section bg-zinc-950">
        <div className="page-container">
          <StaggerContainer className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <StaggerItem key={study.slug}>
                <CaseStudyCard {...study} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  );
}
