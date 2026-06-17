import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import Section from "@/components/ui/Section";
import { ArrowRight } from "lucide-react";

export default function ContactCTA() {
  return (
    <Section variant="alt" animate={false}>
      <div className="mx-auto max-w-3xl text-center">
        <FadeIn>
          <h2 className="text-display-md mb-5 text-white">
            Ready to build your <span className="gradient-text">next product?</span>
          </h2>
          <p className="text-body-lg mx-auto mb-10 max-w-sm">
            Tell us about your project. We&apos;ll respond within 24 hours with a brief outline
            and a call invite.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href="/contact">
              Start a Project <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/about" variant="ghost">
              Meet the team
            </Button>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
