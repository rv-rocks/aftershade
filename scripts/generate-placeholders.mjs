// Generates clearly-labelled SVG placeholder images for all artwork,
// hero, artist, blog and OG slots. Replace with real photographs and
// artwork before launch (see README.md "Content checklist").
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const root = join(process.cwd(), "public", "images");

const c = {
  paper: "#F8F5EF",
  white: "#FFFFFF",
  ink: "#171717",
  stone: "#5E5A54",
  line: "#DDD7CE",
  bronze: "#B28A58",
  sand: "#E9DFD0",
};

function escapeXml(value) {
  const amp = "&" + "amp;";
  const lt = "&" + "lt;";
  const gt = "&" + "gt;";
  return value.replace(/&/g, amp).replace(/</g, lt).replace(/>/g, gt);
}

function file(path, content) {
  const full = join(root, path);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content);
  console.log("wrote", path);
}

function frame(w, h) {
  return `<rect x="24" y="24" width="${w - 48}" height="${h - 48}" fill="none" stroke="${c.line}" stroke-width="2"/>`;
}

function label(text, x, y, size = 38, fill = c.stone, italic = false) {
  const fontStyle = italic ? ' font-style="italic"' : "";
  return `<text x="${x}" y="${y}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif"${fontStyle} font-size="${size}" fill="${fill}">${escapeXml(text)}</text>`;
}

function face(x, y, s = 1, extra = "") {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c.ink}" stroke-width="5" stroke-linecap="round">
    <path d="M0 -170 C -95 -170 -140 -85 -140 10 C -140 115 -75 190 0 190 C 75 190 140 115 140 10 C 140 -85 95 -170 0 -170 Z"/>
    <path d="M -140 -30 C -150 -150 -70 -205 0 -205 C 70 -205 150 -150 140 -30"/>
    <path d="M -70 -40 q 20 -18 40 0"/>
    <path d="M 30 -40 q 20 -18 40 0"/>
    <path d="M 0 -10 C -6 20 -8 35 0 42"/>
    <path d="M -35 95 q 35 25 70 0"/>
    ${extra}
  </g>`;
}

function couple(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${face(-95, 10, 0.8)}
    ${face(95, 10, 0.8)}
  </g>`;
}

function family(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${face(-150, 0, 0.72)}
    ${face(150, 0, 0.72)}
    ${face(0, 140, 0.48)}
  </g>`;
}

function pet(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c.ink}" stroke-width="5" stroke-linecap="round">
    <circle cx="0" cy="0" r="110"/>
    <path d="M -85 -60 L -135 -150 L -35 -105"/>
    <path d="M 85 -60 L 135 -150 L 35 -105"/>
    <circle cx="-38" cy="-25" r="7" fill="${c.ink}" stroke="none"/>
    <circle cx="38" cy="-25" r="7" fill="${c.ink}" stroke="none"/>
    <path d="M -30 35 C -15 55 15 55 30 35"/>
    <ellipse cx="0" cy="25" rx="16" ry="11" fill="${c.ink}" stroke="none"/>
    <path d="M 0 45 L 0 62 M -16 70 q 16 12 32 0"/>
  </g>`;
}

function star(x, y, s = 1) {
  return `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -30 L9 -10 L30 -10 L13 4 L19 25 L0 12 L-19 25 L-13 4 L-30 -10 L-9 -10 Z" fill="none" stroke="${c.bronze}" stroke-width="4" stroke-linejoin="round"/>`;
}

function colorAccents() {
  return `<path d="M -140 -30 C -150 -150 -70 -205 0 -205 C 70 -205 150 -150 140 -30 C 140 -70 95 -125 0 -125 C -95 -125 -140 -70 -140 -30 Z" fill="${c.sand}" stroke="none" opacity="0.9"/>
    <circle cx="-65" cy="45" r="18" fill="${c.bronze}" stroke="none" opacity="0.25"/>
    <circle cx="65" cy="45" r="18" fill="${c.bronze}" stroke="none" opacity="0.25"/>`;
}

function pencil(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) rotate(-30) scale(${s})" fill="none" stroke="${c.ink}" stroke-width="5">
    <rect x="-260" y="-28" width="440" height="56"/>
    <path d="M 180 -28 L 260 0 L 180 28 Z"/>
    <path d="M 232 -11 L 260 0 L 232 11 Z" fill="${c.ink}" stroke="none"/>
    <rect x="-300" y="-28" width="40" height="56" fill="${c.sand}"/>
  </g>`;
}

function camera(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c.ink}" stroke-width="5">
    <rect x="-160" y="-100" width="320" height="200" rx="16"/>
    <rect x="-60" y="-140" width="120" height="40" rx="8"/>
    <circle cx="0" cy="0" r="62"/>
    <circle cx="0" cy="0" r="34"/>
    <circle cx="118" cy="-62" r="10" fill="${c.bronze}" stroke="none"/>
  </g>`;
}

function gift(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c.ink}" stroke-width="5">
    <rect x="-120" y="-60" width="240" height="180"/>
    <rect x="-140" y="-120" width="280" height="60"/>
    <path d="M 0 -120 L 0 120"/>
    <path d="M 0 -120 C -10 -170 -70 -170 -70 -140 C -70 -115 -30 -115 0 -120 C 30 -115 70 -115 70 -140 C 70 -170 10 -170 0 -120 Z"/>
  </g>`;
}

// ---- Artwork placeholders (1200 x 1500) ----
const artwork = (path, motif, labelText) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1500" viewBox="0 0 1200 1500">
  <rect width="1200" height="1500" fill="${c.paper}"/>
  ${frame(1200, 1500)}
  ${motif}
  ${label(labelText, 600, 1400, 40)}
</svg>`;
  file(path, svg);
};

for (let i = 1; i <= 4; i++) {
  artwork(
    `artworks/pencil/pencil-portrait-0${i}.svg`,
    face(600, 640, 1.6),
    `Placeholder — Pencil Portrait 0${i}`,
  );
}
for (let i = 1; i <= 3; i++) {
  artwork(
    `artworks/couple/couple-sketch-0${i}.svg`,
    couple(600, 660, 1.5),
    `Placeholder — Couple Sketch 0${i}`,
  );
}
for (let i = 1; i <= 3; i++) {
  artwork(
    `artworks/family/family-sketch-0${i}.svg`,
    family(600, 620, 1.5),
    `Placeholder — Family Sketch 0${i}`,
  );
}
for (let i = 1; i <= 3; i++) {
  artwork(
    `artworks/pet/pet-sketch-0${i}.svg`,
    pet(600, 660, 1.9),
    `Placeholder — Pet Sketch 0${i}`,
  );
}
for (let i = 1; i <= 2; i++) {
  artwork(
    `artworks/celebrity/celebrity-sketch-0${i}.svg`,
    `${face(600, 660, 1.5)}
    ${star(900, 320, 1.2)}`,
    `Placeholder — Celebrity Sketch 0${i}`,
  );
}
for (let i = 1; i <= 3; i++) {
  artwork(
    `artworks/color/color-sketch-0${i}.svg`,
    face(600, 640, 1.6, colorAccents()),
    `Placeholder — Color Sketch 0${i}`,
  );
}

// ---- Hero (1600 x 1000) ----
file(
  "hero/hero-sketch.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 1600 1000">
  <rect width="1600" height="1000" fill="${c.paper}"/>
  ${frame(1600, 1000)}
  ${face(1080, 470, 1.45)}
  <g stroke="${c.stone}" stroke-width="3" fill="none" opacity="0.45" stroke-linecap="round">
    <path d="M 220 320 q 70 -50 140 0"/>
    <path d="M 250 420 q 60 -40 120 0"/>
    <path d="M 300 520 q 50 -30 100 0"/>
  </g>
  ${label("Your memories, sketched by hand", 800, 900, 52, c.stone, true)}
</svg>`,
);

// ---- Artist (1200 x 1500) ----
file(
  "artist/artist-portrait.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1500" viewBox="0 0 1200 1500">
  <rect width="1200" height="1500" fill="${c.sand}"/>
  ${frame(1200, 1500)}
  <g fill="none" stroke="${c.ink}" stroke-width="5" stroke-linecap="round">
    <circle cx="600" cy="430" r="95"/>
    <path d="M 380 1150 C 380 850 480 700 600 700 C 720 700 820 850 820 1150"/>
  </g>
  ${pencil(880, 900, 0.7)}
  ${label("Artist photograph — placeholder", 600, 1400, 40)}
</svg>`,
);

// ---- Blog images (1600 x 900) ----
const blog = (path, motif, titleText) => {
  file(
    path,
    `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
  <rect width="1600" height="900" fill="${c.paper}"/>
  ${frame(1600, 900)}
  ${motif}
  ${label(titleText, 800, 800, 44)}
</svg>`,
  );
};

blog("blog/blog-photo-guide.svg", camera(800, 400, 1.1), "Photo guide — placeholder");
blog("blog/blog-tips.svg", pencil(800, 400, 1.1), "Tips — placeholder");
blog("blog/blog-pencil-color.svg", `${face(620, 400, 1.0)}${face(980, 400, 1.0, colorAccents())}`, "Pencil vs color — placeholder");
blog("blog/blog-process.svg", `${face(800, 380, 1.0)}${star(1050, 200, 1.0)}`, "Process — placeholder");
blog("blog/blog-gifts.svg", gift(800, 400, 1.1), "Gifts — placeholder");

// ---- OG social card (1200 x 630) ----
file(
  "og/social-card.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${c.paper}"/>
  ${frame(1200, 630)}
  <line x1="540" y1="200" x2="660" y2="200" stroke="${c.bronze}" stroke-width="3"/>
  <text x="600" y="300" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="84" fill="${c.ink}">Sketch Studio</text>
  <text x="600" y="380" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="34" fill="${c.stone}">Handmade portraits from your favourite memories</text>
  <text x="600" y="470" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="24" letter-spacing="6" fill="${c.bronze}">CUSTOM PENCIL PORTRAIT SKETCHES</text>
</svg>`,
);

console.log("Done. Replace all placeholders with real assets before launch.");