import { cn } from "@/lib/utils";

type PageContainerSize = "default" | "narrow" | "wide";

const sizeClasses: Record<PageContainerSize, string> = {
  default: "max-w-6xl",
  narrow: "max-w-3xl",
  wide: "max-w-7xl",
};

export function PageContainer({
  children,
  size = "default",
  className,
}: {
  children: React.ReactNode;
  size?: PageContainerSize;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6",
        sizeClasses[size],
        className,
      )}
    >
      {children}
    </div>
  );
}