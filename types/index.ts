export type Category = "charcoal" | "painting";

export type Artwork = {
  id: string;
  title: string;
  category: Category;
  image: string;
  alt: string;
  featured?: boolean;
  /** Wide artwork: shown whole on a mat instead of cropped to a tall card. */
  landscape?: boolean;
  description?: string;
};

export type PricingPlan = {
  id: string;
  title: string;
  size?: string;
  price: number;
  subjects: string;
  delivery: string;
  features: string[];
  paymentLink?: string;
  popular?: boolean;
};

export type Testimonial = {
  id: string;
  name: string;
  rating: number;
  review: string;
  location?: string;
  artwork?: string;
  artworkAlt?: string;
};

export type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: BlogBlock[];
  image: string;
  imageAlt: string;
  /** CSS object-position that keeps the subject visible in a 16:9 crop. */
  imagePosition?: string;
  date: string;
  readingTime: string;
  category: string;
};

export type SiteConfig = {
  brandName: string;
  artistName: string;
  tagline: string;
  description: string;
  whatsappNumber: string;
  whatsappNumberSecondary?: string;
  email: string;
  instagramUrl: string;
  location: string;
  siteUrl: string;
};

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export type NavLink = {
  label: string;
  href: string;
};