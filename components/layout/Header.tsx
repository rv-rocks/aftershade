import Link from "next/link";
import { site } from "@/data/site";
import { Button } from "@/components/common/Button";
import { MobileMenu } from "@/components/layout/MobileMenu";

const navLinks = [
  { label: "Gallery", href: "/gallery" },
  { label: "Pricing", href: "/pricing" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 md:h-20 lg:max-w-7xl">
        <Link
          href="/"
          className="font-serif text-xl tracking-tight text-ink md:text-2xl"
          aria-label={`${site.name} — home`}
        >
          {site.name}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-stone transition hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Button href="/order" size="sm">
            Order Now
          </Button>
        </div>
        <MobileMenu links={navLinks} />
      </div>
    </header>
  );
}