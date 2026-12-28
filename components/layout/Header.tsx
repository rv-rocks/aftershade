import Link from "next/link";
import Image from "next/image";
import { siteConfig, navLinks } from "@/data/site";
import { NavItem } from "@/components/layout/NavItem";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/common/Button";

export function Header() {
  return (
    // The blur sits on ::before because backdrop-filter on the header itself
    // would make it the containing block for the fixed mobile menu panel.
    <header className="sticky top-0 z-40 border-b border-line before:absolute before:inset-0 before:-z-10 before:bg-cream/90 before:backdrop-blur before:content-['']">
      <PageContainer className="flex h-16 items-center justify-between gap-4 sm:h-20">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5"
          aria-label={`${siteConfig.headerName} — home`}
        >
          <Image
            src="/images/logo.jpg"
            alt={`${siteConfig.headerName} logo`}
            width={1254}
            height={1254}
            className="h-9 w-9 rounded-sm bg-white object-contain p-1 shadow-sm transition-transform duration-300 group-hover:-rotate-6 sm:h-10 sm:w-10"
          />
          <span className="font-display text-xl font-semibold tracking-tight text-ink">
            {siteConfig.headerName}
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <NavItem key={link.href} href={link.href} label={link.label} />
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button href="/order" size="sm" className="max-sm:hidden">
            Commission a Portrait
          </Button>
          <MobileMenu links={[{ label: "Home", href: "/" }, ...navLinks]} />
        </div>
      </PageContainer>
    </header>
  );
}