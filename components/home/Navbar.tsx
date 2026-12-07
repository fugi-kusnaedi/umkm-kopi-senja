"use client";

import { useState } from "react";
import { ArrowRight, Coffee, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { buildWhatsAppLink } from "@/lib/format";

const links = [
  { href: "#produk", label: "Produk" },
  { href: "#keunggulan", label: "Keunggulan" },
  { href: "#cara-pesan", label: "Cara Pesan" },
  { href: "#testimoni", label: "Testimoni" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Navigasi utama"
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          onClick={() => setOpen(false)}
        >
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">
            <Coffee className="size-4" />
          </span>
          <span className="text-sm font-extrabold tracking-tight sm:text-base">
            KOPI<span className="text-primary">SENJA</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <Button asChild size="sm">
            <a
              href={buildWhatsAppLink("Halo Kopi Senja, saya ingin pesan.")}
              target="_blank"
              rel="noreferrer"
            >
              Pesan Sekarang
              <ArrowRight className="size-4" />
            </a>
          </Button>
        </div>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-lg border border-border bg-card md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Tutup menu" : "Buka menu"}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open ? (
        <div id="mobile-menu" className="border-t border-border/70 bg-background md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button asChild className="mt-2 w-full">
              <a
                href={buildWhatsAppLink("Halo Kopi Senja, saya ingin pesan.")}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
              >
                Pesan Sekarang
                <ArrowRight className="size-4" />
              </a>
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}