import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import { SectionHeading } from "@/components/home/SectionHeading";
import { steps } from "@/data/content";

export function Steps() {
  return (
    <section
      id="cara-pesan"
      className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Cara pesan"
          title="Cepat, jelas, dan tanpa ribet"
          description="Tiga langkah saja untuk mulai menikmati kopi dari Kopi Senja."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <AnimatedCard key={step.title} delay={index * 0.08}>
                <div className="relative h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
                  <div className="flex items-center justify-between gap-4">
                    <span className="bg-gradient-to-b from-foreground/50 to-foreground/10 bg-clip-text text-5xl font-extrabold text-transparent">
                      0{index + 1}
                    </span>
                    <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </AnimatedCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}