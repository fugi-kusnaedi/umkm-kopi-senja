import { Spotlight } from "@/components/aceternity/Spotlight";
import { Marquee } from "@/components/aceternity/Marquee";
import { CTA } from "@/components/home/CTA";
import { Features } from "@/components/home/Features";
import { Footer } from "@/components/home/Footer";
import { Hero } from "@/components/home/Hero";
import { Navbar } from "@/components/home/Navbar";
import { Products } from "@/components/home/Products";
import { Steps } from "@/components/home/Steps";
import { Testimonials } from "@/components/home/Testimonials";
import { marqueeItems } from "@/data/content";

export default function Home() {
  return (
    <main id="top" className="relative min-h-screen bg-background text-foreground">
      <Spotlight />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <div className="border-y border-border/70 bg-muted/40">
          <Marquee items={marqueeItems} />
        </div>
        <Products />
        <Features />
        <Steps />
        <Testimonials />
        <CTA />
        <Footer />
      </div>
    </main>
  );
}