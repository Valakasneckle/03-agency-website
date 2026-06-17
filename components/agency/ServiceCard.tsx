import Card from "@/components/ui/Card";
import { Service } from "@/data/services";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface ServiceCardProps extends Service {
  href?: string;
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  benefits,
  href = "/services",
}: ServiceCardProps) {
  return (
    <Card hover className="flex h-full flex-col">
      <div className="mb-5 flex h-[42px] w-[42px] items-center justify-center rounded-xl border border-brand-500/20 bg-brand-600/10">
        <Icon className="h-[18px] w-[18px] text-brand-300" />
      </div>

      <h3 className="mb-2 text-base font-semibold tracking-tight text-white">{title}</h3>
      <p className="mb-4 flex-1 text-[13.5px] leading-relaxed text-zinc-500">{description}</p>

      <ul className="mb-5 flex flex-col gap-2">
        {benefits.map((benefit) => (
          <li key={benefit} className="flex items-center gap-2 text-[13px] text-zinc-500">
            <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-600" />
            {benefit}
          </li>
        ))}
      </ul>

      <Link
        href={href}
        className="mt-auto inline-flex items-center gap-1.5 text-[13px] font-medium text-brand-300"
      >
        Learn more <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </Card>
  );
}
