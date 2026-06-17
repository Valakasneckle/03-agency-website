import CaseStudies from "@/components/sections/CaseStudies";
import ContactCTA from "@/components/sections/ContactCTA";
import Hero from "@/components/sections/Hero";
import Process from "@/components/sections/Process";
import Services from "@/components/sections/Services";
import TechStack from "@/components/sections/TechStack";
import Testimonials from "@/components/sections/Testimonials";
import BlogPreview from "@/components/sections/BlogPreview";
import FadeIn from "@/components/ui/FadeIn";

const stats = [
  { value: "48h", label: "Average response time" },
  { value: "32+", label: "Products shipped" },
  { value: "98%", label: "Client retention" },
  { value: "$0", label: "Cost overruns" },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="border-y border-zinc-800/60 bg-zinc-900/40">
        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:px-16">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <FadeIn key={stat.label} className="text-center">
                <div className="mb-1 text-3xl font-bold tracking-tight text-white">
                  {stat.value}
                </div>
                <div className="text-sm text-zinc-500">{stat.label}</div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <Services />
      <CaseStudies />
      <Process />
      <TechStack />
      <Testimonials />
      <BlogPreview />
      <ContactCTA />
    </>
  );
}
