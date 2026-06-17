import TechStackGrid from "@/components/agency/TechStackGrid";
import FadeIn from "@/components/ui/FadeIn";
import Section from "@/components/ui/Section";

export default function TechStack() {
  return (
    <Section id="stack" variant="alt" animate={false}>
      <FadeIn className="mb-12 text-center">
        <span className="section-tag mx-auto mb-4 block w-fit">Technology</span>
        <h2 className="text-display-md mb-4 text-white">
          Built on the <span className="gradient-text">modern stack</span>
        </h2>
        <p className="text-body-lg mx-auto max-w-md">
          Battle-tested technologies chosen for performance, developer experience, and
          long-term maintainability.
        </p>
      </FadeIn>
      <FadeIn>
        <TechStackGrid />
      </FadeIn>
    </Section>
  );
}
