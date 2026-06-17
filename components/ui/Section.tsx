import FadeIn from "@/components/ui/FadeIn";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  containerClassName?: string;
  variant?: "dark" | "alt";
  animate?: boolean;
}

export default function Section({
  children,
  id,
  className,
  containerClassName,
  variant = "dark",
  animate = true,
}: SectionProps) {
  const content = (
    <div className={cn("max-w-7xl mx-auto px-6 sm:px-10 lg:px-16", containerClassName)}>
      {children}
    </div>
  );

  return (
    <section
      id={id}
      className={cn(
        "py-24",
        variant === "alt" && "border-y border-zinc-800/60 bg-zinc-900/30",
        variant === "dark" && "bg-zinc-950",
        className
      )}
    >
      {animate ? <FadeIn>{content}</FadeIn> : content}
    </section>
  );
}
