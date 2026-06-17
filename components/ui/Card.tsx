import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className, hover = false }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-zinc-800/70 bg-zinc-900/50 p-6 backdrop-blur-sm",
        hover && "card-hover",
        className
      )}
    >
      {children}
    </div>
  );
}
