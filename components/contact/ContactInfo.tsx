import { site } from "@/data/site";
import { whatsappLinks } from "@/lib/whatsapp";

const items = [
  {
    label: "WhatsApp",
    value: site.whatsappNumber,
    href: whatsappLinks.chat(),
    external: true,
  },
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    external: false,
  },
  {
    label: "Instagram",
    value: site.instagramHandle,
    href: site.instagramUrl,
    external: true,
  },
  {
    label: "Location",
    value: site.location,
    href: undefined,
    external: false,
  },
];

export function ContactInfo() {
  return (
    <div>
      <h2 className="font-serif text-2xl text-ink">Get in Touch</h2>
      <p className="mt-3 text-sm leading-relaxed text-stone">
        The fastest way to reach us is WhatsApp — send a photo or a question
        and we’ll reply with guidance and a quote.
      </p>
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {items.map((item) => (
          <li key={item.label} className="flex items-center justify-between gap-4 py-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-stone">
                {item.label}
              </p>
              {item.href ? (
                <a
                  href={item.href}
                  className="mt-1 inline-block text-[15px] font-medium text-ink transition hover:text-bronze"
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {item.value}
                </a>
              ) : (
                <p className="mt-1 text-[15px] font-medium text-ink">
                  {item.value}
                </p>
              )}
            </div>
            {item.external && (
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 shrink-0 text-stone"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path
                  d="M7 17L17 7M9 7h8v8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}