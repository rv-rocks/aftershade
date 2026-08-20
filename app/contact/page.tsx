import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PageContainer } from "@/components/layout/PageContainer";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the artist — WhatsApp, email, Instagram or the contact form. Send your photo and get a quote.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact"
        description="Questions, photo reviews or a custom idea — reach out and we’ll get back to you quickly."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />
      <section className="bg-cream py-12 md:py-16">
        <PageContainer className="grid gap-12 lg:grid-cols-2">
          <ContactInfo />
          <ContactForm />
        </PageContainer>
      </section>
    </>
  );
}