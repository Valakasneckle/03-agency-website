import FadeIn from "@/components/ui/FadeIn";
import { caseStudies, getCaseStudyBySlug } from "@/lib/case-studies";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return caseStudies.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return { title: "Not Found" };
  return { title: study.title, description: study.previewDescription };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const sections = [
    { num: "01", label: "The Problem", content: study.problem, color: "#ef4444" },
    { num: "02", label: "Our Solution", content: study.solution, color: "#7c3aed" },
    { num: "03", label: "Architecture", content: study.architecture, color: "#8b5cf6" },
  ];

  return (
    <>
      <section className="page-hero bg-hero-glow">
        <div className="page-container" style={{ maxWidth: "56rem" }}>
          <FadeIn>
            <Link href="/case-studies" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#71717a", fontSize: "13px", textDecoration: "none", marginBottom: "32px" }}>
              <ArrowLeft style={{ width: "14px", height: "14px" }} /> Back to case studies
            </Link>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
              <span className="section-tag">{study.category}</span>
              <span style={{ display: "flex", alignItems: "center", gap: "5px", color: "#52525b", fontSize: "12px" }}>
                <Clock style={{ width: "12px", height: "12px" }} /> {study.timeline}
              </span>
            </div>
            <p style={{ color: "#52525b", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "8px" }}>{study.client}</p>
            <h1 className="text-display-lg text-white" style={{ marginBottom: "20px" }}>{study.title}</h1>
            <p className="text-body-lg" style={{ maxWidth: "520px" }}>{study.previewDescription}</p>
          </FadeIn>
        </div>
      </section>

      {/* Stack */}
      <div style={{ background: "rgba(24,24,27,0.4)", borderTop: "1px solid rgba(39,39,42,0.5)", borderBottom: "1px solid rgba(39,39,42,0.5)", padding: "18px 0" }}>
        <div className="page-container" style={{ maxWidth: "56rem" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {study.stack.map((tech) => (
              <span key={tech} style={{ padding: "4px 12px", borderRadius: "8px", background: "rgba(39,39,42,0.7)", color: "#a1a1aa", fontSize: "12px", fontFamily: "monospace" }}>{tech}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <section className="page-section" style={{ background: "#09090b" }}>
        <div className="page-container" style={{ maxWidth: "56rem", display: "flex", flexDirection: "column", gap: "40px" }}>
          {sections.map(({ num, label, content, color }) => (
            <FadeIn key={num}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                <div style={{ width: "32px", height: "32px", borderRadius: "10px", background: `${color}15`, border: `1px solid ${color}30`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ color, fontSize: "11px", fontWeight: 700 }}>{num}</span>
                </div>
                <h2 style={{ color: "white", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.01em" }}>{label}</h2>
              </div>
              <div style={{ padding: "24px", borderRadius: "16px", background: "rgba(24,24,27,0.5)", border: "1px solid rgba(39,39,42,0.7)" }}>
                <p style={{ color: "#d4d4d8", fontSize: "14px", lineHeight: "1.75" }}>{content}</p>
              </div>
            </FadeIn>
          ))}

          {/* Results */}
          <FadeIn>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <div style={{ width: "32px", height: "32px", borderRadius: "10px", background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.25)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "#10b981", fontSize: "11px", fontWeight: 700 }}>04</span>
              </div>
              <h2 style={{ color: "white", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.01em" }}>Results</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "10px" }}>
              {study.results.map((r) => (
                <div key={r} style={{ display: "flex", alignItems: "flex-start", gap: "10px", padding: "14px 16px", borderRadius: "12px", background: "rgba(24,24,27,0.5)", border: "1px solid rgba(39,39,42,0.7)" }}>
                  <CheckCircle2 style={{ width: "16px", height: "16px", color: "#10b981", flexShrink: 0, marginTop: "1px" }} />
                  <span style={{ color: "#d4d4d8", fontSize: "13px", lineHeight: "1.55" }}>{r}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Testimonial */}
          {study.testimonial && (
            <FadeIn>
              <div style={{
                padding: "28px 32px", borderRadius: "20px",
                background: "rgba(124,58,237,0.04)", border: "1px solid rgba(124,58,237,0.18)",
                borderTop: "2px solid rgba(124,58,237,0.3)",
              }}>
                <p style={{ color: "#e4e4e7", fontSize: "16px", lineHeight: "1.7", fontStyle: "italic", marginBottom: "20px" }}>
                  &ldquo;{study.testimonial.quote}&rdquo;
                </p>
                <div style={{ fontSize: "13px" }}>
                  <span style={{ color: "white", fontWeight: 600 }}>{study.testimonial.author}</span>
                  <span style={{ color: "#52525b" }}> — {study.testimonial.role}</span>
                </div>
              </div>
            </FadeIn>
          )}
        </div>
      </section>

      <section className="page-section-alt">
        <div className="page-container" style={{ textAlign: "center", maxWidth: "40rem" }}>
          <FadeIn>
            <h2 className="text-display-md text-white" style={{ marginBottom: "16px" }}>Want results like these?</h2>
            <p className="text-body-lg" style={{ marginBottom: "32px" }}>Tell us about your project and we&apos;ll put together a free scoping proposal.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
              <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "11px 24px", borderRadius: "12px", background: "#7c3aed", color: "white", fontSize: "14px", fontWeight: 600, textDecoration: "none" }}>
                Start a project <ArrowRight style={{ width: "14px", height: "14px" }} />
              </Link>
              <Link href="/case-studies" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "11px 24px", borderRadius: "12px", border: "1px solid rgba(63,63,70,0.7)", color: "#d4d4d8", fontSize: "14px", fontWeight: 600, textDecoration: "none" }}>
                More case studies
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
