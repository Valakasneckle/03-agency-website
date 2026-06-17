import { ProcessStep as ProcessStepType } from "@/data/process";

interface ProcessStepProps extends ProcessStepType {
  isLast?: boolean;
}

export default function ProcessStep({
  number,
  title,
  description,
  outcome,
  isLast = false,
}: ProcessStepProps) {
  return (
    <div className="flex gap-5">
      <div className="flex flex-shrink-0 flex-col items-center">
        <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-brand-500/25 bg-brand-600/10">
          <span className="font-mono text-[13px] font-bold text-brand-300">{number}</span>
        </div>
        {!isLast && (
          <div className="mt-1 min-h-10 w-px flex-1 bg-gradient-to-b from-brand-500/25 to-transparent" />
        )}
      </div>

      <div className={isLast ? "pt-2" : "pb-9 pt-2"}>
        <h3 className="mb-1.5 text-[15px] font-semibold tracking-tight text-white">{title}</h3>
        <p className="mb-2 text-[13.5px] leading-relaxed text-zinc-500">{description}</p>
        <p className="text-[13px] text-brand-300">{outcome}</p>
      </div>
    </div>
  );
}
