import { cn } from "@/lib/utils";

// Isolated Tally integration. Replace this component if the form
// provider changes.
export function TallyEmbed({
  formUrl,
  title,
  className,
}: {
  formUrl: string;
  title: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden border border-line bg-paper",
        className,
      )}
    >
      <iframe
        src={formUrl}
        title={title}
        loading="lazy"
        className="h-[640px] w-full border-0 sm:h-[720px]"
      />
    </div>
  );
}