import FadeIn from "@/components/ui/FadeIn";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Not Found" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <section className="page-hero bg-hero-glow">
        <div className="page-container" style={{ maxWidth: "52rem" }}>
          <FadeIn>
            <Link href="/blog" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#71717a", fontSize: "13px", textDecoration: "none", marginBottom: "32px" }}>
              <ArrowLeft style={{ width: "14px", height: "14px" }} /> Back to blog
            </Link>
            <span className="section-tag" style={{ marginBottom: "20px", display: "inline-block" }}>{post.category}</span>
            <h1 className="text-display-lg text-white" style={{ marginBottom: "24px" }}>{post.title}</h1>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
              <span style={{ color: "#71717a", fontSize: "13px" }}>{post.author}</span>
              <span style={{ display: "flex", alignItems: "center", gap: "5px", color: "#52525b", fontSize: "13px" }}>
                <Calendar style={{ width: "13px", height: "13px" }} />
                {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "5px", color: "#52525b", fontSize: "13px" }}>
                <Clock style={{ width: "13px", height: "13px" }} /> {post.readTime}
              </span>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="page-section" style={{ background: "#09090b" }}>
        <div className="page-container" style={{ maxWidth: "52rem" }}>
          <FadeIn>
            <article className="prose prose-zinc prose-invert prose-lg max-w-none
              prose-headings:font-bold prose-headings:text-white prose-headings:tracking-tight
              prose-p:text-zinc-300 prose-p:leading-relaxed
              prose-a:text-brand-400 prose-a:no-underline hover:prose-a:text-brand-300
              prose-strong:text-white
              prose-code:text-brand-300 prose-code:bg-zinc-800/50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
              prose-pre:bg-zinc-900 prose-pre:border prose-pre:border-zinc-800 prose-pre:rounded-2xl
              prose-li:text-zinc-300
              prose-hr:border-zinc-800
            ">
              <MDXRemote source={post.content} />
            </article>
          </FadeIn>
        </div>
      </section>

      <section className="page-section-alt">
        <div className="page-container" style={{ textAlign: "center", maxWidth: "40rem" }}>
          <FadeIn>
            <h2 style={{ color: "white", fontWeight: 700, fontSize: "22px", letterSpacing: "-0.02em", marginBottom: "12px" }}>
              Want to build something like this?
            </h2>
            <p style={{ color: "#71717a", fontSize: "14px", lineHeight: "1.65", marginBottom: "24px" }}>
              We put these patterns into production every week. Tell us about your project.
            </p>
            <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "10px 22px", borderRadius: "12px", background: "#7c3aed", color: "white", fontSize: "14px", fontWeight: 600, textDecoration: "none" }}>
              Start a project <ArrowRight style={{ width: "14px", height: "14px" }} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
