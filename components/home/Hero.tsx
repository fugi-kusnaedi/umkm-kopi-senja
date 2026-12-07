import { ArrowRight, CupSoda, Flame, Sparkles, Star, Truck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CoffeeCup } from "@/components/home/CoffeeCup";
import { buildWhatsAppLink } from "@/lib/format";
import { stats } from "@/data/content";

function RatingStars() {
  return (
    <div className="flex items-center gap-1 text-amber-300" aria-label="Rating 4,9 dari 5">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} className="size-3.5 fill-current" aria-hidden="true" />
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_72%_12%,rgba(251,191,36,0.12),transparent_42%)]"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-8">
            <Badge
              variant="outline"
              className="w-fit gap-2 rounded-full border-primary/25 bg-primary/10 px-3 py-1 text-primary"
            >
              <Sparkles className="size-3" />
              UMKM lokal pilihan
            </Badge>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Rasakan senja dalam{" "}
              <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-amber-200 bg-clip-text text-transparent">
                setiap gelas kopi.
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Kopi Senja menghadirkan biji kopi pilihan dan minuman khas yang
              diseduh dengan sederhana, hangat, dan penuh perhatian. Rasanya
              bersahaja dan bikin nagih.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <a
                  href={buildWhatsAppLink("Halo Kopi Senja, saya ingin pesan.")}
                  target="_blank"
                  rel="noreferrer"
                >
                  Pesan Sekarang
                  <ArrowRight className="size-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#produk">
                  <CupSoda className="size-4" />
                  Lihat Menu
                </a>
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <RatingStars />
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">4,9/5</span> dari{" "}
                1.200+ pelanggan
              </p>
            </div>

            <dl className="grid grid-cols-3 gap-4 border-t border-border/70 pt-6">
              {stats.slice(0, 3).map((item) => (
                <div key={item.label}>
                  <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-lg font-bold text-foreground sm:text-xl">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div
              className="absolute -inset-8 rounded-[3rem] bg-gradient-to-tr from-amber-400/20 via-orange-400/10 to-transparent blur-2xl"
              aria-hidden="true"
            />
            <div className="relative rounded-[2rem] border border-border/70 bg-card/70 p-5 shadow-2xl backdrop-blur">
              <div className="overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-amber-300/25 via-orange-400/10 to-transparent p-4">
                <div className="relative mx-auto flex h-72 w-72 items-center justify-center">
                  <div
                    className="absolute size-64 rounded-full border border-white/10"
                    aria-hidden="true"
                  />
                  <CoffeeCup className="relative h-64 w-64" />
                </div>
              </div>
              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                    Diseduh hari ini
                  </p>
                  <p className="mt-1 font-semibold text-foreground">
                    Kopi Tubruk Sarageduah
                  </p>
                </div>
                <Badge className="shrink-0 border-emerald-400/20 bg-emerald-500/10 text-emerald-300">
                  Siap
                </Badge>
              </div>
            </div>

            <div className="absolute -left-4 top-12 hidden animate-float items-center gap-2 rounded-2xl border border-border/70 bg-card/90 px-3 py-2 shadow-lg backdrop-blur sm:flex">
              <Flame className="size-4 text-amber-400" />
              <span className="text-xs font-medium text-foreground">
                Roasted weekly
              </span>
            </div>

            <div className="absolute -right-3 bottom-20 hidden animate-float items-center gap-2 rounded-2xl border border-border/70 bg-card/90 px-3 py-2 shadow-lg backdrop-blur sm:flex"
              style={{ animationDelay: "1.2s" }}
            >
              <Truck className="size-4 text-primary" />
              <span className="text-xs font-medium text-foreground">
                Gratis ongkir
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}