import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";
import { Button } from "@/components/common/Button";

/**
 * Tally order form embed. Isolated on purpose so the form provider can be
 * swapped later without touching the rest of the site. Configure the form
 * URL in NEXT_PUBLIC_TALLY_ORDER_URL (.env.local).
 */
export function TallyForm() {
  const tallyUrl = process.env.NEXT_PUBLIC_TALLY_ORDER_URL;

  if (!tallyUrl) {
    return (
      <div className="rounded-sm border border-dashed border-line bg-white/60 p-8 text-center">
        <p className="font-display text-xl font-semibold text-ink">
          Order form coming soon
        </p>
        <p className="mt-2 text-sm text-muted">
          In the meantime, place your order directly on WhatsApp.
        </p>
        <Button
          href={whatsappUrl(whatsappMessages.order)}
          external
          variant="accent"
          className="mt-5"
          trackEvent="order_click"
        >
          Order on WhatsApp
        </Button>
      </div>
    );
  }

  return (
    <iframe
      src={tallyUrl}
      title="Commission a custom portrait"
      className="h-[900px] w-full rounded-sm border border-line bg-white"
      loading="lazy"
    />
  );
}