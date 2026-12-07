import { Quote, Star } from "lucide-react";

import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/home/SectionHeading";
import { testimonials } from "@/data/content";

function RatingStars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 text-amber-300" aria-label={`Rating ${count} dari 5`}>
      {Array.from({ length: count }).map((_, index) => (
        <Star key={index} className="size-3.5 fill-current" aria-hidden="true" />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section
      id="testimoni"
      className="scroll-mt-24 bg-muted/30 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Testimoni"
          title="Orang sudah coba, lalu kembali lagi"
          description="Bukan sekadar kata kategori. Ini cerita singkat dari pelanggan yang sudah menikmati Kopi Senja."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <AnimatedCard key={testimonial.name} delay={index * 0.07}>
              <Card className="h-full py-0">
                <CardContent className="flex h-full flex-col gap-4 p-6">
                  <div className="flex items-center justify-between gap-3">
                    <RatingStars count={testimonial.rating} />
                    <Quote className="size-5 text-primary/40" />
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                    “{testimonial.quote}”
                  </p>
                  <div className="flex items-center gap-3 border-t border-border/70 pt-4">
                    <span className="grid size-10 place-items-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                      {testimonial.initials}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}