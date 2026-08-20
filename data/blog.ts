import type { BlogPost } from "@/types";

// Static blog content. Move to a CMS only when the content
// volume justifies it.
export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-choose-the-perfect-photo-for-a-portrait-sketch",
    title: "How to Choose the Perfect Photo for a Portrait Sketch",
    description:
      "The right reference photo makes all the difference. Here is what to look for — and what to avoid — before ordering a portrait sketch.",
    date: "2026-07-12",
    readMinutes: 4,
    image: "/images/blog/blog-photo-guide.svg",
    imageAlt: "Placeholder blog image — a line drawing of a camera",
    content: [
      {
        type: "paragraph",
        text: "A portrait sketch is only as good as the photograph it is based on. The artist can interpret, refine and elevate a face, but certain details are impossible to recover from a poor reference. Choosing the right photo is the single biggest factor in how your final sketch turns out.",
      },
      { type: "heading", text: "What to look for" },
      {
        type: "list",
        items: [
          "A clear, unobstructed face — nothing covering the eyes, nose or mouth",
          "Good, even lighting with soft shadows rather than harsh glare",
          "Sharp focus on the eyes, even if the background is slightly soft",
          "A natural expression that feels like the person",
          "A plain or simple background that does not distract",
          "A high-resolution original, not a screenshot or a heavily filtered image",
        ],
      },
      { type: "heading", text: "What to avoid" },
      {
        type: "list",
        items: [
          "Blurry or shaky photos, especially of the face",
          "Faces hidden behind hands, phones, glasses reflections or objects",
          "Strong backlighting that turns the face into a silhouette",
          "Deep shadows covering half the face",
          "Extreme close-ups that crop the head or neck awkwardly",
          "Photos where the person is looking far away from the camera",
        ],
      },
      {
        type: "paragraph",
        text: "If you have several options, choose the one where the eyes are in focus and the lighting is even. A slightly older photo with good quality will always produce a better sketch than a sharp-looking but blurry or backlit image.",
      },
      {
        type: "paragraph",
        text: "Still unsure? Send us your top two or three photos on WhatsApp before ordering and we will recommend the best one for a sketch.",
      },
    ],
  },
  {
    slug: "5-tips-to-get-the-best-pencil-sketch",
    title: "5 Tips to Get the Best Pencil Sketch",
    description:
      "Five practical tips that improve the quality of your custom pencil sketch — from photo choice to how you frame the final piece.",
    date: "2026-06-20",
    readMinutes: 3,
    image: "/images/blog/blog-tips.svg",
    imageAlt: "Placeholder blog image — a line drawing of a pencil",
    content: [
      {
        type: "paragraph",
        text: "Ordering a custom pencil sketch is easy. Getting a sketch you will love for years takes a little thought. Here are five tips that consistently improve the final result.",
      },
      { type: "heading", text: "1. Start with the best photo you have" },
      {
        type: "paragraph",
        text: "Spend ten minutes choosing the reference photo carefully. Clear eyes, even lighting and an unobstructed face matter more than the exact moment captured.",
      },
      { type: "heading", text: "2. Choose the size for where it will live" },
      {
        type: "paragraph",
        text: "A sketch on a desk looks different from one on a wall. If the piece will hang in a living room, A3 or A2 gives it presence. If it is a personal keepsake, A4 is intimate and lovely.",
      },
      { type: "heading", text: "3. Tell the artist what matters to you" },
      {
        type: "paragraph",
        text: "A particular expression, an accessory, a background detail — mention it in your order. Small instructions help the artist prioritise what is meaningful to you.",
      },
      { type: "heading", text: "4. Use the preview step" },
      {
        type: "paragraph",
        text: "You will receive a digital preview before finalisation. This is your chance to request small adjustments. Look at the preview on a phone and on a computer — details read differently on each.",
      },
      { type: "heading", text: "5. Frame it properly" },
      {
        type: "paragraph",
        text: "A simple frame with a matte border makes a sketch feel like finished art. Keep it away from direct sunlight so the paper and graphite stay preserved for decades.",
      },
    ],
  },
  {
    slug: "pencil-vs-color-portraits",
    title: "Pencil vs Color Portraits: Which Should You Choose?",
    description:
      "Both mediums have their own charm. Here is how pencil and color portraits differ, and how to decide which suits your photo and your space.",
    date: "2026-05-30",
    readMinutes: 4,
    image: "/images/blog/blog-pencil-color.svg",
    imageAlt: "Placeholder blog image — pencil and color strokes",
    content: [
      {
        type: "paragraph",
        text: "Pencil portraits are the classic choice for a reason: graphite captures light, shadow and expression with a quiet, timeless elegance. Color portraits add warmth and vibrancy. Neither is better — they simply feel different.",
      },
      { type: "heading", text: "The pencil portrait" },
      {
        type: "list",
        items: [
          "Timeless, editorial look that suits any interior",
          "Excellent at rendering texture, hair and subtle expression",
          "Works beautifully from black-and-white reference photos",
          "Ages gracefully — graphite on good paper lasts generations",
        ],
      },
      { type: "heading", text: "The color portrait" },
      {
        type: "list",
        items: [
          "Warm, lively feel that matches colorful spaces",
          "Great for capturing skin tones, clothing and backgrounds",
          "A striking choice for gifts and wall statements",
          "Best from well-lit, true-color reference photos",
        ],
      },
      { type: "heading", text: "How to decide" },
      {
        type: "paragraph",
        text: "If your photo is in black and white, or you want a classic keepsake, choose pencil. If your space is warm and colorful, or the subject's clothing and setting matter to you, choose color. When in doubt, message us with your photo and we will tell you honestly which medium it suits.",
      },
    ],
  },
  {
    slug: "how-a-portrait-sketch-is-made",
    title: "How a Portrait Sketch Is Made",
    description:
      "From the first line to the final preview — a look inside the process of turning a photograph into a hand-drawn portrait.",
    date: "2026-05-10",
    readMinutes: 5,
    image: "/images/blog/blog-process.svg",
    imageAlt: "Placeholder blog image — sketching process illustration",
    content: [
      {
        type: "paragraph",
        text: "Every custom sketch follows the same careful sequence. Knowing the process makes it easier to understand what happens after you place an order — and why each step, including the preview, exists.",
      },
      { type: "heading", text: "1. Reference review" },
      {
        type: "paragraph",
        text: "The photo is reviewed for clarity, lighting and composition. If anything is unclear, the artist asks for an alternative before starting.",
      },
      { type: "heading", text: "2. Composition" },
      {
        type: "paragraph",
        text: "Light construction lines place the head, shoulders and proportions on the paper. This stage decides where the eyes sit and how the face fills the frame.",
      },
      { type: "heading", text: "3. Structure and features" },
      {
        type: "paragraph",
        text: "Eyes, nose, mouth and hair are drawn with increasing precision. The likeness is built here — feature by feature, checked against the reference repeatedly.",
      },
      { type: "heading", text: "4. Shading and texture" },
      {
        type: "paragraph",
        text: "Graphite layers create depth: skin tones, hair texture, clothing and background. This is the stage where a drawing becomes a portrait.",
      },
      { type: "heading", text: "5. Preview and approval" },
      {
        type: "paragraph",
        text: "A digital preview is shared with you. Small adjustments are made until you are happy with the likeness.",
      },
      { type: "heading", text: "6. Finishing and packaging" },
      {
        type: "paragraph",
        text: "Final details are cleaned up, the paper is protected with rigid backing and corner guards, and the sketch is sealed for delivery.",
      },
    ],
  },
  {
    slug: "best-gift-ideas-for-birthdays-and-anniversaries",
    title: "Best Gift Ideas for Birthdays and Anniversaries",
    description:
      "Gifts people actually keep. Why a handmade sketch of a person, a pet or a couple outperforms the usual options on special days.",
    date: "2026-04-18",
    readMinutes: 3,
    image: "/images/blog/blog-gifts.svg",
    imageAlt: "Placeholder blog image — a gift sketch illustration",
    content: [
      {
        type: "paragraph",
        text: "The best gifts are personal. A handmade sketch is personal by definition — it is a portrait of the person you are giving it to, drawn from a memory they care about.",
      },
      { type: "heading", text: "Why a sketch makes a great gift" },
      {
        type: "list",
        items: [
          "It is unique — no two sketches are ever the same",
          "It lasts: quality paper and graphite endure for decades",
          "It works for birthdays, anniversaries, weddings and farewells",
          "Pet portraits are a surprising favourite with animal lovers",
          "The unboxing moment is part of the gift",
        ],
      },
      { type: "heading", text: "What to order for whom" },
      {
        type: "list",
        items: [
          "For a partner: a couple sketch from your favourite photo together",
          "For a parent: a pencil portrait that captures their expression",
          "For a family: a group sketch for the living room wall",
          "For an animal lover: a pet portrait with personality",
          "For a friend: a single portrait or a color sketch for warmth",
        ],
      },
      {
        type: "paragraph",
        text: "A note of advice: order a little ahead of the date. Sketches take several days, and a gift that arrives on time beats a beautiful one that arrives late.",
      },
    ],
  },
];