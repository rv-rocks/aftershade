import type { Artwork } from "@/types";

export const categories: { id: string; label: string }[] = [
  { id: "all", label: "All" },
  { id: "charcoal", label: "Charcoal Portraits" },
  { id: "painting", label: "Paintings" },
];

export const artworks: Artwork[] = [
  {
    id: "smiley",
    title: "Smiley",
    category: "charcoal",
    image: "/images/artworks/smiley.jpg",
    alt: "Hand-drawn charcoal portrait of a smiling subject",
    description:
      "A black and white charcoal portrait full of creativity and detail, showcasing the skill and artistic vision of Aftershade.",
  },
  {
    id: "classical-girl",
    title: "Classical Girl",
    category: "charcoal",
    image: "/images/artworks/classical-girl.jpg",
    alt: "Charcoal portrait inspired by the elegance of Indian classical dance",
    description:
      "Inspired by the elegance of India's classical dance traditions — a portrait that captures intricate beauty and cultural richness with artistic precision.",
  },
  {
    id: "the-drenched",
    title: "The Drenched",
    category: "charcoal",
    image: "/images/artworks/the-drenched.jpg",
    alt: "Dramatic charcoal portrait of a boy as water cascades over him",
    featured: true,
    description:
      "A striking portrait capturing the raw emotion of a boy as water cascades over him — powerful, intimate and evocative visual storytelling.",
  },
  {
    id: "lord-krishna",
    title: "Lord Krishna",
    category: "painting",
    image: "/images/artworks/lord-krishna.jpg",
    alt: "Painting of Lord Krishna capturing divine beauty and cultural heritage",
    featured: true,
    description:
      "A beautiful painting of Lord Krishna that reflects a dedication to capturing divine beauty and cultural heritage in fine art.",
  },
  {
    id: "hanumanji",
    title: "Hanumanji",
    category: "painting",
    image: "/images/artworks/hanumanji.jpg",
    alt: "Detailed painting of Hanumanji combining spiritual meaning with artistic quality",
    featured: true,
    landscape: true,
    description:
      "A carefully crafted portrait of Hanumanji that combines spiritual meaning with artistic quality, detailed and culturally meaningful.",
  },
  {
    id: "mt-fuji",
    title: "Mt. Fuji",
    category: "painting",
    image: "/images/artworks/mt-fuji.jpg",
    alt: "Oil painting of Mount Fuji capturing its beauty and calmness",
    featured: true,
    landscape: true,
    description:
      "A carefully made painting capturing the landmark's beauty and calmness — precise art blended with emotional storytelling.",
  },
];

export function getArtworksByCategory(category: string): Artwork[] {
  if (category === "all") return artworks;
  return artworks.filter((artwork) => artwork.category === category);
}

// Shown on the homepage. Leaves out Smiley and Classical Girl, which already
// appear there as the hero and gift images.
export function getFeaturedArtworks(): Artwork[] {
  return artworks.filter((artwork) => artwork.featured);
}
