import BlogCard from "@/components/agency/BlogCard";
import FadeIn, { StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import Section from "@/components/ui/Section";
import { blogPosts } from "@/data/blog";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function BlogPreview() {
  return (
    <Section variant="alt" animate={false}>
      <FadeIn className="mb-12">
        <span className="section-tag mb-4 block w-fit">Insights</span>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="text-display-md max-w-xl text-white">
            Latest from the <span className="gradient-text">VectorForge team</span>
          </h2>
          <Link
            href="/blog"
            className="flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-brand-400 transition-colors hover:text-brand-300"
          >
            View all articles <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </FadeIn>

      <StaggerContainer className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {blogPosts.map((post) => (
          <StaggerItem key={post.slug}>
            <BlogCard {...post} />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}
