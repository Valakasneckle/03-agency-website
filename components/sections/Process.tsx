import ProcessStep from "@/components/agency/ProcessStep";
import FadeIn from "@/components/ui/FadeIn";
import Section from "@/components/ui/Section";
import { processSteps } from "@/data/process";

export default function Process() {
  return (
    <Section id="process" animate={false}>
      <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
        <FadeIn>
          <span className="section-tag mb-4 block w-fit">How we work</span>
          <h2 className="text-display-md mb-5 text-white">
            A process built for <span className="gradient-text">zero surprises</span>
          </h2>
          <p className="text-body-lg max-w-sm">
            We&apos;ve refined our development process over dozens of projects to eliminate
            scope creep, miscommunication, and late surprises.
          </p>
        </FadeIn>

        <div>
          {processSteps.map((step, index) => (
            <FadeIn key={step.number} delay={index * 0.08}>
              <ProcessStep {...step} isLast={index === processSteps.length - 1} />
            </FadeIn>
          ))}
        </div>
      </div>
    </Section>
  );
}
