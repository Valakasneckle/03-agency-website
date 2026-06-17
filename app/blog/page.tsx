import BlogCard from "@/components/agency/BlogCard";
import FadeIn from "@/components/ui/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { blogPosts } from "@/data/blog";
import { getAllPosts } from "@/lib/blog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Engineering insights on AI, full-stack architecture, and marketplace development from the VectorForge Studio team.",
};

export default function BlogPage() {
  const mdxPosts = getAllPosts();
  const [featured] = blogPosts;

  return (
    <>
      <section className="page-hero bg-hero-glow">
        <div className="page-container">
          <FadeIn>
            <span className="section-tag mb-6 inline-block">Engineering insights</span>
            <h1 className="text-display-xl mb-5 max-w-xl text-white">
              From the <span className="gradient-text">VectorForge team</span>
            </h1>
            <p className="text-body-lg max-w-lg">
              Technical deep-dives, architecture decisions, and lessons learned from
              building AI SaaS, marketplaces, and internal tools in production.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="page-section bg-zinc-950">
        <div className="page-container">
          {featured && (
            <FadeIn className="mb-6">
              <BlogCard {...featured} />
            </FadeIn>
          )}

          <StaggerContainer className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.slice(1).map((post) => (
              <StaggerItem key={post.slug}>
                <BlogCard {...post} />
              </StaggerItem>
            ))}
          </StaggerContainer>

          {mdxPosts.length > 0 && (
            <p className="mt-8 text-center text-sm text-zinc-600">
              Full article content available at{" "}
              {mdxPosts.map((post, index) => (
                <span key={post.slug}>
                  <a href={`/blog/${post.slug}`} className="text-brand-300 hover:text-brand-200">
                    {post.title}
                  </a>
                  {index < mdxPosts.length - 1 ? " · " : ""}
                </span>
              ))}
            </p>
          )}
        </div>
      </section>
    </>
  );
}
