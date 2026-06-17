import ServiceCard from "@/components/agency/ServiceCard";
import FadeIn, { StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";
import { services } from "@/data/services";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "From AI SaaS to marketplace platforms — explore the full range of development services offered by VectorForge Studio.",
};

const faq = [
  {
    q: "How long does a typical project take?",
    a: "MVPs typically take 6–10 weeks. Full-featured platforms with multiple integrations range from 12–20 weeks. We give you a precise timeline after the discovery phase.",
  },
  {
    q: "Do you take on ongoing retainer work?",
    a: "Yes. After delivery, many clients stay on a monthly retainer for feature development, performance optimization, and technical advisory.",
  },
  {
    q: "Who owns the code and IP?",
    a: "You do. We transfer full ownership of all code, assets, and infrastructure configurations at handover.",
  },
  {
    q: "What is your pricing model?",
    a: "We work on fixed-scope projects with milestone-based payments, or time-and-materials for evolving scopes. All projects begin with a free scoping call.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero bg-hero-glow">
        <div className="page-container">
          <FadeIn>
            <span className="section-tag mb-6 inline-block">What we build</span>
            <h1 className="text-display-xl mb-5 max-w-2xl text-white">
              Specialized services for <span className="gradient-text">ambitious products</span>
            </h1>
            <p className="text-body-lg max-w-xl">
              We don&apos;t do everything — we do a focused set of things exceptionally well.
              Every service has been refined across multiple real-world production deployments.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="page-section bg-zinc-950">
        <div className="page-container">
          <StaggerContainer className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <StaggerItem key={service.title}>
                <ServiceCard {...service} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="page-section-alt">
        <div className="page-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <FadeIn>
              <h2 className="text-display-md mb-5 text-white">
                Every project includes <span className="gradient-text">the full package</span>
              </h2>
              <p className="text-body-lg mb-7 max-w-md">
                We don&apos;t hand over a GitHub repo and disappear. Every engagement includes
                documentation, testing, deployment, and post-launch support as standard.
              </p>
              <Button href="/contact">
                Discuss your project <ArrowRight className="h-4 w-4" />
              </Button>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {[
                  "Full TypeScript codebase",
                  "Unit & integration tests",
                  "CI/CD pipeline setup",
                  "Production deployment",
                  "Technical documentation",
                  "30-day post-launch support",
                  "IP assignment agreement",
                  "Handover walkthrough call",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-zinc-800/60 bg-zinc-900/60 px-4 py-3.5"
                  >
                    <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-brand-300" />
                    <span className="text-[13px] text-zinc-300">{item}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="page-section bg-zinc-950">
        <div className="page-container max-w-3xl">
          <FadeIn className="mb-12 text-center">
            <h2 className="text-display-md text-white">
              Frequently asked <span className="gradient-text">questions</span>
            </h2>
          </FadeIn>
          <div className="flex flex-col gap-3">
            {faq.map((item, index) => (
              <FadeIn key={item.q} delay={index * 0.06}>
                <div className="rounded-2xl border border-zinc-800/70 bg-zinc-900/50 p-6">
                  <h3 className="mb-2.5 text-[15px] font-semibold text-white">{item.q}</h3>
                  <p className="text-[13.5px] leading-relaxed text-zinc-500">{item.a}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section-alt">
        <div className="page-container max-w-2xl text-center">
          <FadeIn>
            <h2 className="text-display-md mb-4 text-white">Ready to get started?</h2>
            <p className="text-body-lg mb-8">
              Book a free 30-minute scoping call. No pitch, no pressure.
            </p>
            <Button href="/contact" size="lg">
              Start a project <ArrowRight className="h-4 w-4" />
            </Button>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
