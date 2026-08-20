import Link from "next/link";
import { site } from "@/data/site";
import { whatsappLinks } from "@/lib/whatsapp";

const exploreLinks = [
  { label: "Gallery", href: "/gallery" },
  { label: "Pricing", href: "/pricing" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About", href: "/about" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
];

const supportLinks = [
  { label: "Order a Sketch", href: "/order" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
];

export function Footer() {
  return (
    <footer className="bg-ink text-cream/75">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-16 lg:max-w-7xl">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <p className="font-serif text-2xl text-cream">{site.name}</p>
            <p className="mt-2 font-script text-xl text-bronze">
              {site.tagline}
            </p>
            <p className="mt-4 text-sm leading-relaxed">{site.location}</p>
          </div>
          <nav aria-label="Explore">
            <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-cream/50">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Support">
            <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-cream/50">
              Support
            </h4>
            <ul className="mt-4 space-y-2.5">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-cream/50">
              Get in Touch
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={whatsappLinks.chat()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-cream"
                >
                  WhatsApp: {site.whatsappNumber}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="transition hover:text-cream"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-cream"
                >
                  {site.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-cream/15 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="font-script text-base text-bronze">
            Every sketch is drawn by hand.
          </p>
        </div>
      </div>
    </footer>
  );
}