import { ArrowRight, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { buildWhatsAppLink } from "@/lib/format";
import { site } from "@/data/content";

export function CTA() {
  return (
    <section className="px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-primary/20 bg-gradient-to-br from-primary/20 via-card to-card px-6 py-14 text-center shadow-2xl sm:px-12">
        <div
          className="absolute inset-0 opacity-20 [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:18px_18px] text-foreground"
          aria-hidden="true"
        />
        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
            Kopi Senja
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Mulai hari yang lebih hangat hari ini.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Pesan satu minuman atau paket biji kopi, lalu nikmati seduhan
            yang dibuat dengan waktu dan perhatian.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <a
                href={buildWhatsAppLink(`Halo ${site.name}, saya ingin pesan.` )}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle className="size-4" />
                Chat via WhatsApp
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#produk">
                Lihat Menu
                <ArrowRight className="size-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}