// Single source of truth for business information.
// PLACEHOLDER: values marked below must be confirmed with the artist
// before launch (see README.md "Content checklist").
export const site = {
  name: "Sketch Studio",
  artistName: "Ananya Iyer",
  tagline: "Handmade portraits from your favourite memories",
  description:
    "Custom handmade pencil sketches created from your favourite memories. Order portrait sketches, couple sketches, family sketches and pet portraits — drawn by hand and delivered to your door.",
  siteUrl: "https://sketchstudio.example.com", // PLACEHOLDER: production domain
  whatsappNumber: "+91 98765 43210", // PLACEHOLDER: real WhatsApp number
  email: "hello@sketchstudio.example", // PLACEHOLDER: real email
  instagramUrl: "https://www.instagram.com/sketchstudio", // PLACEHOLDER
  instagramHandle: "@sketchstudio", // PLACEHOLDER
  location: "Mumbai, India", // PLACEHOLDER: real location
  tallyOrderFormUrl: "https://tally.so/r/YOUR_ORDER_FORM_ID", // PLACEHOLDER
  tallyContactFormUrl: "https://tally.so/r/YOUR_CONTACT_FORM_ID", // PLACEHOLDER
} as const;

export const trustIndicators = [
  "100% Handmade",
  "Premium Quality",
  "On-Time Delivery",
  "Safe Packaging",
  "Satisfaction Guaranteed",
] as const;