import Link from "next/link";
import Image from "next/image";
import { siteConfig, footerCategories, footerPages } from "@/data/site";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";
import { PageContainer } from "@/components/layout/PageContainer";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-white/40">
      <PageContainer className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5">
            <Image
              src="/images/logo.jpg"
              alt={`${siteConfig.brandName} logo`}
              width={1254}
              height={1254}
              className="h-9 w-9 rounded-sm bg-white object-contain p-1 shadow-sm"
            />
            <span className="font-display text-xl font-semibold text-ink">
              {siteConfig.brandName}
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            {siteConfig.tagline}. Handmade charcoal portraits and original oil
            paintings — drawn and painted with care.
          </p>
        </div>

        <nav aria-label="Footer — pages">
          <h3 className="font-display text-lg font-semibold text-ink">Explore</h3>
          <ul className="mt-4 space-y-2.5">
            {footerPages.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-muted transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer — portfolio categories">
          <h3 className="font-display text-lg font-semibold text-ink">Portfolio</h3>
          <ul className="mt-4 space-y-2.5">
            {footerCategories.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-muted transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-display text-lg font-semibold text-ink">Get in Touch</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li>
              <a
                href={whatsappUrl(whatsappMessages.chat)}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="transition-colors hover:text-accent"
              >
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent"
              >
                Instagram
              </a>
            </li>
            <li>{siteConfig.location}</li>
          </ul>
        </div>
      </PageContainer>

      <div className="border-t border-line">
        <PageContainer className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-muted sm:flex-row">
          <p>
            © {year} {siteConfig.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="transition-colors hover:text-accent">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-accent">
              Terms
            </Link>
          </div>
        </PageContainer>
      </div>
    </footer>
  );
}