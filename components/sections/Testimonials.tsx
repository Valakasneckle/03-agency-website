import Card from "@/components/ui/Card";
import FadeIn from "@/components/ui/FadeIn";
import Section from "@/components/ui/Section";
import { testimonials } from "@/data/testimonials";
import { Star } from "lucide-react";

export default function Testimonials() {
  return (
    <Section animate={false}>
      <FadeIn className="mb-12 text-center">
        <span className="section-tag mx-auto mb-4 block w-fit">Client stories</span>
        <h2 className="text-display-md text-white">
          What our clients <span className="gradient-text">say</span>
        </h2>
      </FadeIn>

      <FadeIn>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.author} className="flex h-full flex-col">
              <div className="mb-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className="h-3.5 w-3.5 fill-brand-400 text-brand-400"
                  />
                ))}
              </div>
              <p className="mb-5 flex-1 text-sm leading-relaxed text-zinc-300">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 border-t border-zinc-800/50 pt-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-500/25 bg-brand-600/10">
                  <span className="text-[11px] font-bold text-brand-300">
                    {testimonial.avatar}
                  </span>
                </div>
                <div>
                  <div className="text-[13px] font-semibold text-white">
                    {testimonial.author}
                  </div>
                  <div className="text-xs text-zinc-600">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </FadeIn>
    </Section>
  );
}
