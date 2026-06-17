import FadeIn, { StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { ArrowRight, Shield, Target, Users, Zap } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "VectorForge Studio is a specialist development agency founded by engineers who got tired of watching great product ideas fail due to poor execution.",
};

const team = [
  { name: "Alex Mercer", role: "Founder & Lead Engineer", bio: "10 years in full-stack development. Previously led engineering at two Y Combinator companies. Obsessed with TypeScript, distributed systems, and clean architecture.", initials: "AM", skills: ["Next.js", "Distributed Systems", "AI/ML", "Architecture"] },
  { name: "Lena Kovacs", role: "AI & Backend Engineer", bio: "Former ML engineer at a European fintech. Specializes in LLM integration, RAG pipelines, and building AI systems that actually work in production.", initials: "LK", skills: ["OpenAI", "LangChain", "Python", "PostgreSQL"] },
  { name: "Jordan Reeves", role: "UI/UX Engineer", bio: "Design-engineer hybrid with a background in product design. Bridges the gap between Figma and production-quality React — fast.", initials: "JR", skills: ["React", "Figma", "Tailwind", "Framer Motion"] },
  { name: "Mia Thornton", role: "DevOps & Infrastructure", bio: "AWS-certified infrastructure engineer. Keeps our deployments bulletproof. Database performance, CI/CD pipelines, and zero-downtime releases.", initials: "MT", skills: ["AWS", "Docker", "PostgreSQL", "GitHub Actions"] },
];

const values = [
  { icon: Shield, title: "No bullshit", description: "We tell you what's actually buildable in your timeline and budget. We'd rather lose a deal than set unrealistic expectations." },
  { icon: Zap, title: "Ship fast, ship right", description: "Speed and quality aren't mutually exclusive. We use opinionated tooling and proven patterns so we move fast without accumulating debt." },
  { icon: Users, title: "You own everything", description: "No lock-in, no mysterious black boxes. You get the code, the docs, the infrastructure access, and an IP assignment agreement." },
  { icon: Target, title: "Outcomes over outputs", description: "We measure success by the business outcomes your product delivers — not by lines of code written or tickets closed." },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero bg-hero-glow">
        <div className="page-container">
          <FadeIn>
            <span className="section-tag" style={{ marginBottom: "24px", display: "inline-block" }}>Our story</span>
            <h1 className="text-display-xl text-white" style={{ maxWidth: "600px", marginBottom: "20px" }}>
              Built by engineers who{" "}
              <span className="gradient-text">ship products</span>
            </h1>
            <p className="text-body-lg" style={{ maxWidth: "520px" }}>
              VectorForge Studio was founded by engineers who got tired of watching great product ideas fail due to poor technical execution. We exist to close that gap.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Story */}
      <section className="page-section" style={{ background: "#09090b", paddingTop: "64px" }}>
        <div className="page-container" style={{ maxWidth: "52rem" }}>
          <FadeIn>
            <p style={{ color: "#d4d4d8", fontSize: "16px", lineHeight: "1.75", marginBottom: "24px" }}>
              We started VectorForge Studio after seeing the same pattern repeat itself: a founder with a genuinely good idea, a freelancer or agency that couldn&apos;t deliver, and months of wasted runway. The problem wasn&apos;t ambition — it was execution.
            </p>
            <p style={{ color: "#d4d4d8", fontSize: "16px", lineHeight: "1.75", marginBottom: "24px" }}>
              So we built the team we always wanted to hire. A small group of senior engineers with deep specializations — AI, full-stack web, infrastructure, UI/UX — who work as a tight unit on a limited number of projects per year. We don&apos;t scale with junior developers. Every project gets senior hands.
            </p>
            <p style={{ color: "#d4d4d8", fontSize: "16px", lineHeight: "1.75" }}>
              Today we work with founders, product leads, and CTOs across Europe and North America, building the AI SaaS products, marketplaces, and internal tools that form the backbone of their businesses.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Values */}
      <section className="page-section-alt">
        <div className="page-container">
          <FadeIn style={{ marginBottom: "48px" }}>
            <h2 className="text-display-md text-white" style={{ marginBottom: "12px" }}>
              How we <span className="gradient-text">operate</span>
            </h2>
            <p className="text-body-lg">Four principles that govern every project we take on.</p>
          </FadeIn>
          <StaggerContainer style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "14px" }}>
            {values.map((v) => (
              <StaggerItem key={v.title}>
                <div style={{ padding: "24px", borderRadius: "16px", background: "rgba(24,24,27,0.5)", border: "1px solid rgba(39,39,42,0.7)" }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.18)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
                    <v.icon style={{ width: "18px", height: "18px", color: "#a78bfa" }} />
                  </div>
                  <h3 style={{ color: "white", fontWeight: 600, fontSize: "16px", marginBottom: "8px" }}>{v.title}</h3>
                  <p style={{ color: "#71717a", fontSize: "13.5px", lineHeight: "1.65" }}>{v.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Team */}
      <section className="page-section" style={{ background: "#09090b" }}>
        <div className="page-container">
          <FadeIn style={{ marginBottom: "48px" }}>
            <h2 className="text-display-md text-white" style={{ marginBottom: "12px" }}>
              The <span className="gradient-text">team</span>
            </h2>
            <p className="text-body-lg" style={{ maxWidth: "400px" }}>
              A small, senior team. Everyone who works on your project is someone you could talk to directly.
            </p>
          </FadeIn>
          <StaggerContainer style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "14px" }}>
            {team.map((m) => (
              <StaggerItem key={m.name}>
                <div style={{ display: "flex", gap: "16px", padding: "24px", borderRadius: "16px", background: "rgba(24,24,27,0.5)", border: "1px solid rgba(39,39,42,0.7)" }}>
                  <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.18)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ color: "#a78bfa", fontWeight: 700, fontSize: "14px" }}>{m.initials}</span>
                  </div>
                  <div>
                    <div style={{ color: "white", fontWeight: 600, fontSize: "15px" }}>{m.name}</div>
                    <div style={{ color: "#a78bfa", fontSize: "12px", marginBottom: "8px" }}>{m.role}</div>
                    <p style={{ color: "#71717a", fontSize: "13px", lineHeight: "1.6", marginBottom: "12px" }}>{m.bio}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                      {m.skills.map((s) => (
                        <span key={s} style={{ padding: "2px 8px", borderRadius: "6px", background: "rgba(39,39,42,0.6)", color: "#a1a1aa", fontSize: "11.5px", fontFamily: "monospace" }}>{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="page-section-alt">
        <div className="page-container" style={{ textAlign: "center", maxWidth: "40rem" }}>
          <FadeIn>
            <h2 className="text-display-md text-white" style={{ marginBottom: "16px" }}>Work with us</h2>
            <p className="text-body-lg" style={{ marginBottom: "32px" }}>
              We take on 2–3 new projects per quarter. If your timing aligns, we&apos;d love to hear about what you&apos;re building.
            </p>
            <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "12px 28px", borderRadius: "12px", background: "#7c3aed", color: "white", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>
              Get in touch <ArrowRight style={{ width: "15px", height: "15px" }} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
