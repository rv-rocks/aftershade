import { cn } from "@/lib/utils";

type DividerProps = {
  className?: string;
  ornament?: boolean;
};

export function Divider({ className, ornament = false }: DividerProps) {
  if (ornament) {
    return (
      <div className={cn("flex items-center justify-center gap-3", className)}>
        <span aria-hidden="true" className="h-px w-16 bg-line" />
        <span aria-hidden="true" className="text-lg text-accent">
          ✦
        </span>
        <span aria-hidden="true" className="h-px w-16 bg-line" />
      </div>
    );
  }
  return <hr aria-hidden="true" className={cn("h-px w-full border-0 bg-line", className)} />;
}