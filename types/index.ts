export type ArtworkCategory =
  | "pencil"
  | "couple"
  | "family"
  | "pet"
  | "celebrity"
  | "color";

export type ArtworkCategoryFilter = "all" | ArtworkCategory;

export type Artwork = {
  id: string;
  title: string;
  category: ArtworkCategory;
  image: string;
  alt: string;
  featured: boolean;
};

export type PricingPlan = {
  id: string;
  title: string;
  size?: string;
  price: number;
  currency: string;
  subjects: string;
  paper: string;
  delivery: string;
  features: string[];
  paymentLink?: string;
  popular?: boolean;
};

export type Testimonial = {
  id: string;
  name: string;
  location?: string;
  rating: number;
  review: string;
  artworkImage?: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type BlogSection =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readMinutes: number;
  image: string;
  imageAlt: string;
  content: BlogSection[];
};