import sharp from "sharp";

const width = 1200;
const height = 630;

// Noise texture pattern
const noiseRects = [];
for (let i = 0; i < 2000; i++) {
  const x = Math.floor(Math.random() * 600);
  const y = Math.floor(Math.random() * 450);
  const opacity = (Math.random() * 0.08).toFixed(3);
  noiseRects.push(`<rect x="${300 + x}" y="${60 + y}" width="2" height="2" fill="#000" opacity="${opacity}"/>`);
}

const svg = `
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <!-- Dark background -->
  <rect width="${width}" height="${height}" fill="#0a0a0a"/>

  <!-- Lime sticker card -->
  <rect x="300" y="60" width="600" height="450" rx="8" fill="#d4e94e"/>

  <!-- Paper texture noise -->
  ${noiseRects.join("\n  ")}

  <!-- Subtle grain overlay -->
  <rect x="300" y="60" width="600" height="450" rx="8" fill="url(#grain)" opacity="0.3"/>
  <defs>
    <filter id="grainFilter">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <pattern id="grain" width="100%" height="100%" patternUnits="objectBoundingBox">
      <rect width="600" height="450" filter="url(#grainFilter)" opacity="0.15"/>
    </pattern>
  </defs>

  <!-- Curled corner effect -->
  <path d="M860 510 L900 510 L900 470 Z" fill="#0a0a0a" opacity="0.12"/>
  <path d="M860 510 L900 470 L860 470 Z" fill="#b8cc3a"/>

  <!-- "best taste" top-left (large, bold) -->
  <text x="340" y="120" font-family="system-ui, -apple-system, sans-serif" font-size="28" fill="#0a0a0a" font-weight="700">best taste</text>
  <text x="340" y="152" font-family="system-ui, -apple-system, sans-serif" font-size="28" fill="#0a0a0a" font-weight="700">from the internet</text>

  <!-- "+" top-right -->
  <text x="860" y="120" font-family="system-ui, sans-serif" font-size="28" fill="#0a0a0a" text-anchor="end">+</text>

  <!-- Selection frame around oolala -->
  <rect x="420" y="210" width="360" height="130" fill="none" stroke="#0a0a0a" stroke-width="1.5"/>

  <!-- Corner handles -->
  <rect x="414" y="204" width="10" height="10" fill="#0a0a0a"/>
  <rect x="776" y="204" width="10" height="10" fill="#0a0a0a"/>
  <rect x="414" y="336" width="10" height="10" fill="#0a0a0a"/>
  <rect x="776" y="336" width="10" height="10" fill="#0a0a0a"/>

  <!-- Mid handles -->
  <rect x="594" y="204" width="10" height="10" fill="#0a0a0a"/>
  <rect x="594" y="336" width="10" height="10" fill="#0a0a0a"/>

  <!-- oolala.png label -->
  <rect x="700" y="190" width="80" height="18" fill="#d4e94e" stroke="#0a0a0a" stroke-width="0.5"/>
  <text x="740" y="203" font-family="monospace" font-size="9" fill="#0a0a0a" text-anchor="middle">oolala.png</text>

  <!-- oolala wordmark -->
  <text x="600" y="300" font-family="system-ui, -apple-system, sans-serif" font-size="72" fill="#0a0a0a" text-anchor="middle" font-weight="700" letter-spacing="-1">oolala</text>

  <!-- "1080×1350" bottom-left -->
  <text x="340" y="485" font-family="monospace" font-size="12" fill="#0a0a0a" opacity="0.4">1080×1350</text>

  <!-- "saved" badge bottom-right -->
  <rect x="795" y="470" width="55" height="22" rx="4" fill="none" stroke="#0a0a0a" stroke-width="1" opacity="0.5"/>
  <text x="822" y="486" font-family="system-ui, sans-serif" font-size="11" fill="#0a0a0a" text-anchor="middle" opacity="0.6">saved</text>

  <!-- Bottom bar -->
  <line x1="60" y1="560" x2="1140" y2="560" stroke="#d4e94e" stroke-width="0.5" opacity="0.3"/>
  <text x="90" y="590" font-family="system-ui, sans-serif" font-size="13" fill="#f2f2f2" font-weight="500">oolala.space</text>
  <text x="480" y="590" font-family="system-ui, sans-serif" font-size="13" fill="#8e8e93">landing page inspiration</text>
  <text x="750" y="590" font-family="system-ui, sans-serif" font-size="13" fill="#8e8e93">→</text>
  <text x="850" y="590" font-family="system-ui, sans-serif" font-size="13" fill="#d4e94e" font-weight="500">curated. not generated.</text>
</svg>`;

await sharp(Buffer.from(svg))
  .png()
  .toFile("public/og-image.png");

console.log("OG image generated: public/og-image.png");
