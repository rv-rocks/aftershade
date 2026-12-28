import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";
import { Button } from "@/components/common/Button";

const whatToSend = [
  "One or more clear, well-lit photos",
  "Charcoal portrait or painting",
  "The size you would like, or ask us to suggest one",
  "How many people or pets to include",
  "The date you need it by, if it is a gift",
];

/**
 * Tally order form embed. Isolated on purpose so the form provider can be
 * swapped later without touching the rest of the site. Configure the form
 * URL in NEXT_PUBLIC_TALLY_ORDER_URL (.env.local). Until it is set, the page
 * takes orders on WhatsApp instead.
 */
export function TallyForm() {
  const tallyUrl = process.env.NEXT_PUBLIC_TALLY_ORDER_URL;

  if (!tallyUrl) {
    return (
      <div className="mx-auto max-w-2xl rounded-sm border border-line bg-white/60 p-6 shadow-soft sm:p-10">
        <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
          What to Send Us
        </h2>
        <ul className="mt-5 space-y-3 text-muted">
          {whatToSend.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span aria-hidden="true" className="text-accent">
                ✓
              </span>
              {item}
            </li>
          ))}
        </ul>
        <Button
          href={whatsappUrl(whatsappMessages.order)}
          external
          size="lg"
          className="mt-8 w-full sm:w-auto"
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