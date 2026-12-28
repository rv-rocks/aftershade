import type { Testimonial } from "@/types";

// Only add genuine reviews from real customers. While this list is empty, the
// homepage section, the /testimonials page and its links stay hidden.
//
// Example:
// {
//   id: "t-1",
//   name: "Customer's name",
//   rating: 5,
//   review: "What they said, in their own words.",
//   location: "City",
//   artwork: "/images/artworks/smiley.jpg",
//   artworkAlt: "Description of the artwork",
// },
export const testimonials: Testimonial[] = [];
