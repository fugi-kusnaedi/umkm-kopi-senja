import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import { SectionHeading } from "@/components/home/SectionHeading";
import { features } from "@/data/content";

export function Features() {
  return (
    <section
      id="keunggulan"
      className="scroll-mt-24 bg-muted/30 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Kenapa Kopi Senja"
          title="Sederhana, tapi detailnya nggak asal-asalan"
          description="Kami tahan pada hal-hal yang membuat kopi tetap enak: biji segar, roasting rutin, dan kemasan yang menjaga kesegaran."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <AnimatedCard key={feature.title} delay={index * 0.06}>
                <Card className="h-full py-0 transition-colors hover:border-primary/40">
                  <CardContent className="flex h-full flex-col gap-4 p-6">
                    <div className="grid size-11 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                      <CardDescription className="mt-1.5 text-sm leading-relaxed">
                        {feature.description}
                      </CardDescription>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}