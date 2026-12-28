import { siteConfig } from "@/data/site";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";
import { formatPhone } from "@/lib/utils";

const contactItems = [
  {
    label: "WhatsApp (Jenil)",
    value: formatPhone(siteConfig.whatsappNumber),
    href: whatsappUrl(whatsappMessages.chat),
    external: true,
  },
  {
    label: "WhatsApp (Vyom)",
    value: formatPhone(siteConfig.whatsappNumberSecondary ?? ""),
    href: whatsappUrl(whatsappMessages.chat, siteConfig.whatsappNumberSecondary),
    external: true,
  },
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    external: false,
  },
  {
    label: "Instagram",
    value: "Follow the artists' work",
    href: siteConfig.instagramUrl,
    external: true,
  },
  {
    label: "Location",
    value: siteConfig.location,
    href: undefined,
    external: false,
  },
] as const;

export function ContactInfo() {
  return (
    <dl className="divide-y divide-line">
      {contactItems.map((item) => (
        <div key={item.label} className="py-5">
          <dt className="text-xs uppercase tracking-widest text-muted">
            {item.label}
          </dt>
          {item.href ? (
            <dd className="mt-1.5">
              <a
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="font-display text-xl font-semibold text-ink transition-colors hover:text-accent"
              >
                {item.value}
              </a>
            </dd>
          ) : (
            <dd className="mt-1.5 font-display text-xl font-semibold text-ink">
              {item.value}
            </dd>
          )}
        </div>
      ))}
    </dl>
  );
}