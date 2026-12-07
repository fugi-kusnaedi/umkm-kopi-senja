import { MessageCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import { SectionHeading } from "@/components/home/SectionHeading";
import { buildWhatsAppLink, formatPrice } from "@/lib/format";
import { products, type ProductTone } from "@/data/content";

const tones: Record<
  ProductTone,
  { image: string; icon: string; soft: string }
> = {
  amber: {
    image: "from-amber-400/25 via-orange-400/10 to-transparent",
    icon: "text-amber-300",
    soft: "bg-amber-400/10",
  },
  orange: {
    image: "from-orange-400/25 via-amber-400/10 to-transparent",
    icon: "text-orange-300",
    soft: "bg-orange-400/10",
  },
  violet: {
    image: "from-violet-400/20 via-purple-400/10 to-transparent",
    icon: "text-violet-300",
    soft: "bg-violet-400/10",
  },
  rose: {
    image: "from-rose-400/20 via-pink-400/10 to-transparent",
    icon: "text-rose-300",
    soft: "bg-rose-400/10",
  },
};

export function Products() {
  return (
    <section
      id="produk"
      className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Menu favorit"
          title={
            <>
              Kopi yang bikin nagih
            </>
          }
          description="Empat pilihan paling banyak dipesan: dari es kopi gula aren sampai paket biji kopi untuk rumah Anda."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {products.map((product, index) => {
            const Icon = product.icon;
            const tone = tones[product.tone];

            return (
              <AnimatedCard key={product.id} delay={index * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl">
                  <div
                    className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${tone.image}`}
                  >
                    <div
                      className="absolute inset-0 opacity-20 [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:14px_14px] text-foreground"
                      aria-hidden="true"
                    />
                    <div
                      className={`grid size-16 place-items-center rounded-2xl border border-white/10 bg-background/30 backdrop-blur ${tone.soft}`}
                    >
                      <Icon className={`size-7 ${tone.icon}`} />
                    </div>

                    {product.badge ? (
                      <Badge className="absolute left-4 top-4 border-primary/20 bg-primary/15 text-primary">
                        {product.badge}
                      </Badge>
                    ) : null}
                  </div>

                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <h3 className="text-lg font-semibold leading-snug text-foreground">
                      {product.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {product.description}
                    </p>

                    <div className="mt-auto flex items-end justify-between gap-3 pt-2">
                      <div>
                        <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                          Harga
                        </p>
                        <p className="text-lg font-bold text-foreground">
                          {formatPrice(product.price)}
                        </p>
                      </div>
                      <Button asChild size="sm" variant="outline" className="shrink-0 hover:border-primary/40 hover:bg-primary/10 hover:text-primary">
                        <a
                          href={buildWhatsAppLink(
                            `Halo Kopi Senja, saya mau pesan ${product.name}.`,
                          )}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <MessageCircle className="size-4" />
                          Pesan
                        </a>
                      </Button>
                    </div>
                  </div>
                </article>
              </AnimatedCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}