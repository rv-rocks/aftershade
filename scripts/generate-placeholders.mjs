/**
 * Generates placeholder SVG images for the sketch artist website.
 *
 * Run with: npm run generate:images
 *
 * These are clearly-labelled placeholders only — replace them with the
 * artist's real photographs before going live.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const CREAM = "#F8F5EF";
const INK = "#171717";
const MUTED = "#5E5A54";
const ACCENT = "#B28A58";

function sketchFrame(width, height, title, subtitle, label = "Sample artwork") {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="${CREAM}"/>
  <rect x="${Math.round(width * 0.06)}" y="${Math.round(height * 0.05)}" width="${Math.round(width * 0.88)}" height="${Math.round(height * 0.9)}" fill="none" stroke="${ACCENT}" stroke-width="2" opacity="0.6"/>
  <g stroke="${ACCENT}" stroke-width="1.5" fill="none" opacity="0.35" stroke-linecap="round">
    <path d="M${Math.round(width * 0.2)} ${Math.round(height * 0.7)} Q ${Math.round(width * 0.35)} ${Math.round(height * 0.45)}, ${Math.round(width * 0.5)} ${Math.round(height * 0.65)} T ${Math.round(width * 0.8)} ${Math.round(height * 0.55)}"/>
    <path d="M${Math.round(width * 0.25)} ${Math.round(height * 0.78)} Q ${Math.round(width * 0.4)} ${Math.round(height * 0.6)}, ${Math.round(width * 0.6)} ${Math.round(height * 0.75)}"/>
    <circle cx="${Math.round(width * 0.5)}" cy="${Math.round(height * 0.42)}" r="${Math.round(width * 0.1)}"/>
    <path d="M${Math.round(width * 0.44)} ${Math.round(height * 0.4)} h${Math.round(width * 0.12)}"/>
    <path d="M${Math.round(width * 0.45)} ${Math.round(height * 0.36)} l ${Math.round(width * 0.05)} ${Math.round(width * 0.05)}"/>
    <path d="M${Math.round(width * 0.55)} ${Math.round(height * 0.36)} l ${Math.round(width * 0.05)} ${Math.round(width * 0.05)}"/>
  </g>
  <text x="50%" y="50%" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${Math.round(width * 0.045)}" font-style="italic" fill="${INK}">${title}</text>
  <text x="50%" y="56%" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${Math.round(width * 0.028)}" fill="${MUTED}">${subtitle}</text>
  <text x="50%" y="93%" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${Math.round(width * 0.016)}" letter-spacing="2" fill="${MUTED}">${label} — replace with real artwork</text>
</svg>`;
}

const artworks = [
  { file: "public/images/artworks/pencil/pencil-1.svg", title: "Classic Pencil Portrait", subtitle: "Pencil Portraits" },
  { file: "public/images/artworks/pencil/pencil-2.svg", title: "Soft Shading Study", subtitle: "Pencil Portraits" },
  { file: "public/images/artworks/pencil/pencil-3.svg", title: "Fine Line Portrait", subtitle: "Pencil Portraits" },
  { file: "public/images/artworks/couple/couple-1.svg", title: "Anniversary Couple Sketch", subtitle: "Couple Sketches" },
  { file: "public/images/artworks/couple/couple-2.svg", title: "Engagement Duo", subtitle: "Couple Sketches" },
  { file: "public/images/artworks/family/family-1.svg", title: "Family Portrait", subtitle: "Family Sketches" },
  { file: "public/images/artworks/family/family-2.svg", title: "Grandparents Together", subtitle: "Family Sketches" },
  { file: "public/images/artworks/pet/pet-1.svg", title: "Loyal Companion", subtitle: "Pet Sketches" },
  { file: "public/images/artworks/pet/pet-2.svg", title: "Curious Kitten", subtitle: "Pet Sketches" },
  { file: "public/images/artworks/celebrity/celebrity-1.svg", title: "Celebrity Portrait Study", subtitle: "Celebrity Sketches" },
  { file: "public/images/artworks/celebrity/celebrity-2.svg", title: "Screen Star", subtitle: "Celebrity Sketches" },
  { file: "public/images/artworks/color/color-1.svg", title: "Warm Color Portrait", subtitle: "Color Sketches" },
];

const hero = { file: "public/images/hero/hero-sketch.svg", title: "Handmade Pencil Sketch", subtitle: "Drawn from your photograph" };
const artist = { file: "public/images/artist/artist-portrait.svg", title: "The Artist", subtitle: "Portrait of the artist" };

const blogs = [
  { file: "public/images/blog/blog-1.svg", title: "Choosing the Perfect Photo", subtitle: "Guide" },
  { file: "public/images/blog/blog-2.svg", title: "5 Tips for the Best Sketch", subtitle: "Guide" },
  { file: "public/images/blog/blog-3.svg", title: "Pencil vs Color Portraits", subtitle: "Compare" },
  { file: "public/images/blog/blog-4.svg", title: "How a Sketch Is Made", subtitle: "Behind the art" },
  { file: "public/images/blog/blog-5.svg", title: "Gift Ideas for Every Occasion", subtitle: "Gifting" },
];

function write(file, svg, width, height) {
  const full = join(root, file);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, svg, "utf8");
  console.log(`Generated ${full} (${width}x${height})`);
}

for (const art of artworks) {
  write(art.file, sketchFrame(1200, 1500, art.title, art.subtitle), 1200, 1500);
}

write(hero.file, sketchFrame(1200, 1500, hero.title, hero.subtitle), 1200, 1500);
write(artist.file, sketchFrame(800, 1000, artist.title, artist.subtitle, "Artist photo placeholder"), 800, 1000);

for (const b of blogs) {
  write(b.file, sketchFrame(1600, 900, b.title, b.subtitle), 1600, 900);
}

console.log("Placeholder images generated. Replace them with real artwork before launch.");