import { site } from "@/data/site";
import { TallyEmbed } from "@/components/tally/TallyEmbed";
import { whatsappLinks } from "@/lib/whatsapp";

export function ContactForm() {
  return (
    <div>
      <TallyEmbed
        formUrl={site.tallyContactFormUrl}
        title="Contact form"
      />
      <p className="mt-4 text-sm leading-relaxed text-stone">
        Trouble loading the form? Message us directly on{" "}
        <a
          href={whatsappLinks.chat()}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-ink underline underline-offset-4 transition hover:text-bronze"
        >
          WhatsApp
        </a>{" "}
        instead.
      </p>
    </div>
  );
}