import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: readonly string[];
  className?: string;
};

export function Marquee({ items, className }: MarqueeProps) {
  const group = (
    <ul className="flex shrink-0 items-center gap-4 pr-4">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-4">
          <span className="whitespace-nowrap text-sm font-medium text-muted-foreground">
            {item}
          </span>
          <span className="size-1 rounded-full bg-primary/70" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={cn(
        "relative flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] py-4",
        className,
      )}
    >
      <div className="flex w-max animate-marquee">
        {group}
        <div aria-hidden="true" className="flex">
          {group}
        </div>
      </div>
    </div>
  );
}