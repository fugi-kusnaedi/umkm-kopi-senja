import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "max-w-2xl space-y-4",
        isCenter ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      <div className={cn("flex items-center gap-3", isCenter && "justify-center")}>
        <span className="h-px w-8 bg-primary/60" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
          {eyebrow}
        </span>
        <span className="h-px w-8 bg-primary/60" aria-hidden="true" />
      </div>
      <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}