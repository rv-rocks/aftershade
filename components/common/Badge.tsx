import { cn } from "@/lib/utils";

type BadgeTone = "bronze" | "sand" | "ink";

const toneClasses: Record<BadgeTone, string> = {
  bronze: "bg-bronze text-white",
  sand: "bg-sand text-ink",
  ink: "bg-ink text-cream",
};

export function Badge({
  children,
  tone = "sand",
  className,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 text-[11px] font-medium uppercase tracking-[0.15em]",
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}