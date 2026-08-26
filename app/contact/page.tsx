import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageContainer } from "@/components/layout/PageContainer";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the artists — chat on WhatsApp, send an email, or drop a message through the contact form.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Creative Portraits",
    description: "Get in touch with the artists at Creative Portraits.",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Say hello"
        title="Contact the Artists"
        description="Questions about an order, a custom request or a gift idea? Reach out any time."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="py-12 sm:py-16">
        <PageContainer className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Contact Information
            </h2>
            <p className="mt-3 text-pretty text-muted">
              Prefer a personal conversation? WhatsApp is the fastest way to
              reach the artists directly.
            </p>
            <ContactInfo />
          </div>
          <div className="rounded-sm border border-line bg-white/60 p-6 shadow-soft sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Send a Message
            </h2>
            <p className="mt-3 text-sm text-muted">
              Fill in the form and your message opens right in WhatsApp.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </PageContainer>
      </section>
    </>
  );
}