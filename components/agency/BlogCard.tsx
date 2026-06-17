import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import { BlogPost } from "@/data/blog";
import { Calendar, Clock } from "lucide-react";
import Link from "next/link";

interface BlogCardProps extends BlogPost {}

export default function BlogCard({
  slug,
  title,
  excerpt,
  category,
  date,
  readTime,
}: BlogCardProps) {
  return (
    <Link href={`/blog/${slug}`} className="block h-full">
      <Card hover className="flex h-full flex-col">
        <Badge className="mb-4 self-start">{category}</Badge>
        <h3 className="mb-2.5 flex-1 text-base font-bold leading-snug tracking-tight text-white">
          {title}
        </h3>
        <p className="mb-5 text-[13px] leading-relaxed text-zinc-500">{excerpt}</p>
        <div className="flex gap-4 border-t border-zinc-800/50 pt-4">
          <span className="flex items-center gap-1 text-xs text-zinc-600">
            <Calendar className="h-3 w-3" />
            {new Date(date).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          <span className="flex items-center gap-1 text-xs text-zinc-600">
            <Clock className="h-3 w-3" />
            {readTime}
          </span>
        </div>
      </Card>
    </Link>
  );
}
