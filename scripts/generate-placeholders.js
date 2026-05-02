// Run: node scripts/generate-placeholders.js
// Generates simple SVG placeholder images for demo purposes
// Replace these with your actual landing page screenshots

const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "public", "portfolio");
fs.mkdirSync(dir, { recursive: true });

const colors = ["#6366f1", "#ec4899", "#14b8a6", "#f59e0b", "#8b5cf6", "#ef4444"];
const titles = [
  "SaaS Product Launch",
  "E-commerce Sale",
  "App Download",
  "Webinar Registration",
  "Restaurant Landing",
  "Course Sales Page",
];

for (let i = 1; i <= 6; i++) {
  const color = colors[i - 1];
  const title = titles[i - 1];

  // Thumbnail (400x300)
  const thumb = `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
  <rect width="400" height="300" fill="${color}"/>
  <text x="200" y="140" text-anchor="middle" fill="white" font-size="20" font-family="sans-serif">${title}</text>
  <text x="200" y="170" text-anchor="middle" fill="rgba(255,255,255,0.7)" font-size="14" font-family="sans-serif">Thumbnail Preview</text>
</svg>`;

  // Full image (1200x900)
  const full = `<svg width="1200" height="900" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="900" fill="${color}"/>
  <text x="600" y="420" text-anchor="middle" fill="white" font-size="40" font-family="sans-serif">${title}</text>
  <text x="600" y="470" text-anchor="middle" fill="rgba(255,255,255,0.7)" font-size="24" font-family="sans-serif">Full Resolution Preview</text>
</svg>`;

  fs.writeFileSync(path.join(dir, `thumb-${i}.svg`), thumb);
  fs.writeFileSync(path.join(dir, `full-${i}.svg`), full);
}

console.log("✓ Placeholder images generated in public/portfolio/");
