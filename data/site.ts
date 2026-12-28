import type { NavLink, ProcessStep, SiteConfig } from "@/types";
import { testimonials } from "@/data/testimonials";

export const siteConfig: SiteConfig = {
  // TODO: Replace instagramUrl with the real profile link.
  brandName: "Creative Portraits",
  headerName: "Aftershade",
  artistName: "Jenil Joshi & Vyom Patadiya",
  tagline: "Made with Patience, Detail and Soul",
  description:
    "Handmade black and white charcoal portraits and original oil paintings, created from your photos with patience, detail and soul. Made in India.",
  whatsappNumber: "919426415509",
  whatsappNumberSecondary: "919558509999",
  email: "aftershade15@gmail.com",
  instagramUrl: "https://instagram.com/your-handle",
  location: "Gujarat, India",
  // Used for canonical links, the sitemap and robots.txt. Update it if the
  // site moves to a custom domain.
  siteUrl: "https://aftershade.vercel.app",
};

// Testimonials links appear only once there are real reviews to show.
const testimonialsLink: NavLink[] =
  testimonials.length > 0
    ? [{ label: "Testimonials", href: "/testimonials" }]
    : [];

export const navLinks: NavLink[] = [
  { label: "Gallery", href: "/gallery" },
  { label: "Pricing", href: "/pricing" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About", href: "/about" },
  ...testimonialsLink,
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const footerCategories: NavLink[] = [
  { label: "Charcoal Portraits", href: "/gallery?category=charcoal" },
  { label: "Paintings", href: "/gallery?category=painting" },
];

export const footerPages: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/gallery" },
  { label: "Pricing", href: "/pricing" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About", href: "/about" },
  { label: "Order", href: "/order" },
  ...testimonialsLink,
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
];

export const trustIndicators: string[] = [
  "100% Handmade",
  "Premium Quality",
  "On-Time Delivery",
  "Safe Packaging",
  "Satisfaction Guaranteed",
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Send Your Photo",
    description:
      "Share a clear, well-lit reference photo of the subject you want portrayed.",
  },
  {
    number: "02",
    title: "Choose Style & Size",
    description:
      "Pick a charcoal portrait or an oil painting, in the size and finish that suits your space.",
  },
  {
    number: "03",
    title: "Make Payment",
    description:
      "Pay securely via a payment link after your order is confirmed.",
  },
  {
    number: "04",
    title: "Artwork in Progress",
    description:
      "The artists begin hand-drawing or hand-painting your portrait with care.",
  },
  {
    number: "05",
    title: "Preview & Approval",
    description:
      "You receive a preview and can request adjustments before finalizing.",
  },
  {
    number: "06",
    title: "Delivery",
    description:
      "Your finished artwork is carefully packaged and delivered to you.",
  },
];

export const whyChooseUs: { title: string; description: string }[] = [
  {
    title: "Genuinely Handmade",
    description:
      "Every charcoal portrait and painting is made entirely by hand — never printed, filtered or AI-generated.",
  },
  {
    title: "Attention to Detail",
    description:
      "Features, expressions and fine nuances are studied carefully so your portrait truly feels alive.",
  },
  {
    title: "Personal Connection",
    description:
      "You work directly with the artists — discuss your vision, request changes and approve the final preview.",
  },
  {
    title: "Made to Be Gifted",
    description:
      "Beautifully finished and safely packaged, ready to surprise someone you love.",
  },
];
