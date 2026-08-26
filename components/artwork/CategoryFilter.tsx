import { cn } from "@/lib/utils";

type CategoryFilterProps = {
  categories: { id: string; label: string }[];
  active: string;
  onChange: (id: string) => void;
  className?: string;
};

export function CategoryFilter({
  categories,
  active,
  onChange,
  className,
}: CategoryFilterProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter artwork by category"
      className={cn("flex flex-wrap justify-center gap-2", className)}
    >
      {categories.map((category) => {
        const isActive = active === category.id;
        return (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(category.id)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition-colors",
              isActive
                ? "border-ink bg-ink text-cream"
                : "border-line bg-white/50 text-muted hover:border-accent hover:text-accent"
            )}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
}