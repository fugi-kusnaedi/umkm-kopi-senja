"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

export function Spotlight({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handlePointerMove = (event: PointerEvent) => {
      element.style.setProperty("--spot-x", `${event.clientX}px`);
      element.style.setProperty("--spot-y", `${event.clientY}px`);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-0 hidden md:block",
        className,
      )}
    >
      <div className="absolute left-[var(--spot-x,50%)] top-[var(--spot-y,50%)] size-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400/10 blur-[140px]" />
      <div className="absolute left-[calc(var(--spot-x,50%)-220px)] top-[calc(var(--spot-y,50%)-220px)] size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/10 blur-[120px]" />
    </div>
  );
}