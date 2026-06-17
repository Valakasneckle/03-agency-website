import ServiceCard from "@/components/agency/ServiceCard";
import FadeIn, { StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import Section from "@/components/ui/Section";
import { services } from "@/data/services";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Services() {
  return (
    <Section animate={false}>
      <FadeIn className="mb-12">
        <span className="section-tag mb-4 block w-fit">What we build</span>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="text-display-md max-w-xl text-white">
            Specialized services for <span className="gradient-text">ambitious products</span>
          </h2>
          <Link
            href="/services"
            className="flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-brand-400 transition-colors hover:text-brand-300"
          >
            All services <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </FadeIn>

      <StaggerContainer className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.slice(0, 6).map((service) => (
          <StaggerItem key={service.title}>
            <ServiceCard {...service} />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}
