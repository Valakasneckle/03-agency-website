import ContactForm from "@/components/agency/ContactForm";
import FadeIn from "@/components/ui/FadeIn";
import { Clock, Mail, MapPin, MessageSquare } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with VectorForge Studio. Tell us what you're building and we'll respond within 24 hours.",
};

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@vectorforge.studio",
    href: "mailto:hello@vectorforge.studio",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Remote-first · EU & US timezone coverage",
    href: null,
  },
  {
    icon: Clock,
    label: "Response time",
    value: "Within 24 hours on business days",
    href: null,
  },
  {
    icon: MessageSquare,
    label: "Prefer a call?",
    value: "Book a 30-min scoping call →",
    href: "#",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="page-hero bg-hero-glow">
        <div className="page-container">
          <FadeIn>
            <span className="section-tag mb-6 inline-block">Get in touch</span>
            <h1 className="text-display-xl mb-5 max-w-xl text-white">
              Let&apos;s build your <span className="gradient-text">next product</span>
            </h1>
            <p className="text-body-lg max-w-lg">
              Fill out the brief below and we&apos;ll come back with a scoping outline and a
              suggested timeline within 24 hours.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="page-section bg-zinc-950">
        <div className="page-container">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[3fr_2fr]">
            <FadeIn>
              <div className="rounded-[20px] border border-zinc-800/70 bg-zinc-900/50 p-8">
                <h2 className="mb-7 text-lg font-semibold tracking-tight text-white">
                  Project brief
                </h2>
                <ContactForm />
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="flex flex-col gap-4">
                <div className="rounded-2xl border border-zinc-800/70 bg-zinc-900/50 p-6">
                  <h3 className="mb-5 text-[15px] font-semibold text-white">Contact details</h3>
                  <div className="flex flex-col gap-4">
                    {contactDetails.map((detail) => (
                      <div key={detail.label} className="flex gap-3">
                        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[10px] border border-brand-500/20 bg-brand-600/10">
                          <detail.icon className="h-[15px] w-[15px] text-brand-300" />
                        </div>
                        <div>
                          <div className="mb-0.5 text-[11px] text-zinc-600">{detail.label}</div>
                          {detail.href ? (
                            <a href={detail.href} className="text-[13px] text-zinc-300">
                              {detail.value}
                            </a>
                          ) : (
                            <div className="text-[13px] text-zinc-300">{detail.value}</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-zinc-800/70 bg-zinc-900/50 p-6">
                  <h3 className="mb-5 text-[15px] font-semibold text-white">What happens next</h3>
                  <div className="flex flex-col gap-4">
                    {[
                      { step: "1", title: "We review your brief", desc: "Within 24 hours on business days" },
                      { step: "2", title: "Scoping call", desc: "30-minute call to align on requirements" },
                      { step: "3", title: "Proposal & timeline", desc: "Fixed-scope proposal delivered within 48h" },
                      { step: "4", title: "Kickoff", desc: "Project starts within 1–2 weeks of sign-off" },
                    ].map((item) => (
                      <div key={item.step} className="flex gap-3">
                        <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-brand-600/10">
                          <span className="text-[11px] font-bold text-brand-300">{item.step}</span>
                        </div>
                        <div>
                          <div className="text-[13px] font-medium text-white">{item.title}</div>
                          <div className="mt-0.5 text-xs text-zinc-600">{item.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
