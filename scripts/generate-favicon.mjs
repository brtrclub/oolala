import sharp from "sharp";

const svg = `
<svg width="512" height="512" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#D4E94E"/>
  <rect x="16" y="16" width="68" height="68" fill="none" stroke="#1C1C1E" stroke-width="2" stroke-dasharray="6 4"/>
  <rect x="12" y="12" width="8" height="8" fill="#1C1C1E"/>
  <rect x="80" y="12" width="8" height="8" fill="#1C1C1E"/>
  <rect x="12" y="80" width="8" height="8" fill="#1C1C1E"/>
  <rect x="80" y="80" width="8" height="8" fill="#1C1C1E"/>
  <line x1="20" y1="16" x2="80" y2="16" stroke="#1C1C1E" stroke-width="2"/>
  <line x1="30" y1="24" x2="30" y2="32" stroke="#1C1C1E" stroke-width="1.5"/>
  <line x1="26" y1="28" x2="34" y2="28" stroke="#1C1C1E" stroke-width="1.5"/>
  <circle cx="38" cy="56" r="12" stroke="#1C1C1E" stroke-width="5" fill="none"/>
  <circle cx="62" cy="56" r="12" stroke="#1C1C1E" stroke-width="5" fill="none"/>
</svg>`;

// Favicon 32x32
await sharp(Buffer.from(svg))
  .resize(32, 32)
  .png()
  .toFile("src/app/icon.png");

// Apple touch icon 180x180
await sharp(Buffer.from(svg))
  .resize(180, 180)
  .png()
  .toFile("public/apple-icon.png");

// OO icon for public (no white bg)
await sharp(Buffer.from(svg))
  .resize(192, 192)
  .png()
  .toFile("public/oo-icon.png");

console.log("Favicons generated: icon.png, apple-icon.png, oo-icon.png");
