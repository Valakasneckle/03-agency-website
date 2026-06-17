import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export default function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-brand-500/20 bg-brand-600/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-300",
        className
      )}
    >
      {children}
    </span>
  );
}
