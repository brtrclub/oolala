export interface Section {
  label: string;
  description?: string;
}

export interface LandingPage {
  id: string;
  title: string;
  client: string;
  clientUrl?: string;
  category: string;
  thumbnail: string;
  fullImage: string;
  tags: string[];
  colors?: string[];
  sections?: Section[];
  notes?: string;
}

export const landingPages: LandingPage[] = [
  {
    id: "plum-01",
    title: "Employee Benefits Your Team Deserves",
    client: "Plum",
    clientUrl: "https://www.plumhq.com",
    category: "InsurTech",
    thumbnail:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/w_1920,h_1080,c_crop,g_north,q_90/oolala/plum-landing.jpg",
    fullImage:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/plum-landing.jpg",
    tags: ["InsurTech", "B2B SaaS", "Healthcare", "HR Tech", "Enterprise", "Cinematic", "Emotional", "Founder Letter", "Illustration", "Design"],
    colors: ["#2D1B33", "#5C2D48", "#E8475F", "#F4A261", "#FAF0E6"],
    sections: [
      { label: "Illustrated Hero", description: "Dreamy cityscape with floating UI, sets emotional tone instantly" },
      { label: "Stats + Logo Bar", description: "100K, 600K, 6000 with brand logos. Trust without trying too hard" },
      { label: "Feature Sections", description: "One message per section, alternating layouts, background shifts" },
      { label: "Product UI Screenshots", description: "Real product embedded in context, not flat mockups" },
      { label: "Testimonial", description: "Postman logo large, quote small. Brand association over words" },
      { label: "Founder Letter", description: "Personal, transparent. Different bg to break rhythm" },
      { label: "Final CTA", description: "Warm close, not aggressive. Feels like an invitation" },
    ],
    notes: `• Dark plum / deep purple background with soft gradients
• Warm accents (coral, peach) used sparingly
• No harsh contrast, no pure black or white
• Very spacious layout, large vertical padding
• One clear message per section, clean grid
• Dreamy cinematic illustration style, no stock photos
• Soft lighting, glow, slightly surreal environments
• Product UI floating gently inside the scene
• Rounded corners, soft shadows, no heavy borders
• Large elegant serif headlines, calm not aggressive
• Sans-serif body text with lots of breathing room
• Trust signals woven in naturally: stat counters, logo bar, testimonial with brand logo, founder letter
• Illustrated hero creates aspiration, UI screenshots ground it in product reality
• Each scroll section shifts background tone to keep the journey feeling alive
• Premium, calm, emotionally warm. Nothing loud, flashy, or salesy`,
  },
  {
    id: "portkey-01",
    title: "Production Stack for Gen AI Builders",
    client: "Portkey",
    clientUrl: "https://portkey.ai",
    category: "AI Infra",
    thumbnail:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/w_1920,h_1080,c_crop,g_north,q_90/oolala/portkey-landing.jpg",
    fullImage:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/portkey-landing.jpg",
    tags: ["AI Infra", "Developer Tools", "B2B SaaS", "Dark Mode", "Product-Led", "Design", "Technical"],
    colors: ["#0A0A0F", "#1A1A2E", "#E84855", "#FF6B35", "#4CC9F0"],
    sections: [
      { label: "Hero + Product UI", description: "Dark cinematic hero with live product dashboard embedded. Gradient glow behind UI." },
      { label: "Logo Bar + Stats", description: "2Tn+ tokens, 11,200+ projects, 3,000+ builders. Enterprise credibility." },
      { label: "AI Gateway Pattern", description: "Technical concept explained visually, not just text. Architecture diagram as design." },
      { label: "MCP Tools", description: "Feature section with subtle product screenshots on dark bg" },
      { label: "LLM Pricing", description: "Utility as a feature. Data-driven section builds trust with builders." },
      { label: "AI Governance", description: "Multi-panel feature breakdown with gradient light effects" },
      { label: "Industry Leaders", description: "Stats + press logos. Social proof at scale." },
      { label: "Guides + Resources", description: "Content as conversion. Blog cards with warm imagery." },
      { label: "Final CTA", description: "Clean close. Single line, not desperate." },
    ],
    notes: `• Black / near-black background with deep navy undertones
• Neon gradient accents (blue, cyan, red) used as glow, not flat fills
• High contrast but controlled, slightly futuristic
• Product-first: screenshots, dashboards, code blocks are the visuals
• Structured sections with clear hierarchy, medium spacing
• Real UI and code snippets as primary content, minimal illustration
• Dark cards with subtle borders or glow, floating dark panels
• Gradient overlays behind sections create depth and lighting mood
• Clean sans-serif typography, sharp, readable, slightly compact
• Copy is clear, direct, slightly technical: "Integrate in minutes", "Built for production scale"
• Trust built through volume (2Tn+ tokens, 11K+ projects, 3K+ builders)
• Architecture diagrams presented as design, not documentation
• No emotional storytelling, no soft/dreamy visuals, no marketing fluff
• Dark mode done right: actual light design within darkness`,
  },
  {
    id: "nessie-01",
    title: "The System of Record for AI-Native Thinking",
    client: "Nessie Labs",
    clientUrl: "https://nessielabs.com",
    category: "AI Tools",
    thumbnail:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/w_1920,h_1080,c_crop,g_north,q_90/oolala/nessie-landing.jpg",
    fullImage:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/nessie-landing.jpg",
    tags: ["AI Tools", "Productivity", "Mac App", "Beta Launch", "Illustration", "Warm", "Craft"],
    colors: ["#FAFAF8", "#F5E6D3", "#2C2C2C", "#E67E22", "#4A90D9"],
    sections: [
      { label: "Hero + Illustration", description: "Open notebook with scattered papers, warm lamp light, Nessie dinosaur. Feels handmade, not techy." },
      { label: "Platform Sync", description: "ChatGPT, Claude, Gemini logos in a row. Shows breadth without explaining." },
      { label: "Product UI", description: "Real conversation briefs, structured content. Product speaks for itself." },
      { label: "Three Value Props", description: "Generate, Ask, Travel. Simple cards, no icons needed." },
      { label: "Agent Stack", description: "CLI screenshot showing real usage. Developer credibility." },
      { label: "Privacy Section", description: "Private, local, yours. Trust through simplicity." },
      { label: "Onboarding Calendar", description: "Cal.com embed. Low friction, personal touch." },
    ],
    notes: `• Light, warm background (beige, off-white, soft neutrals)
• Very low contrast, no harsh colors, soft natural lighting
• Real-world metaphor: desk, notebook, scattered papers, warm lamp
• Painterly illustration style, slightly imperfect, human. No stock photos
• Very spacious and minimal, one idea per section
• Light cards with soft shadows, subtle borders or none
• Elegant serif headline creates editorial, thoughtful tone
• Medium-sized headings, not oversized. Comfortable reading spacing
• Nessie dinosaur mascot adds personality without being childish
• Product UI shown in context, not as hero screenshots
• Trust through restraint: "400,000+ conversations synced" is enough
• Copy is calm, confident, not selling hard
• Onboarding via Cal.com embed shows human touch
• Privacy as a feature, not a footnote
• Personal, thoughtful, calm and focused. Not salesy, not loud`,
  },
  {
    id: "wispr-01",
    title: "Don't Type, Just Speak",
    client: "Wispr Flow",
    clientUrl: "https://wisprflow.ai",
    category: "AI Tools",
    thumbnail:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/w_1920,h_1080,c_crop,g_north,q_90/oolala/wispr-landing.jpg",
    fullImage:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/wispr-landing.jpg",
    tags: ["AI Tools", "Productivity", "Voice", "Microanimation", "Design", "Consumer", "Playful", "Closing CTA"],
    colors: ["#1A3A2A", "#F5F0E8", "#FFD93D", "#2C2C2C", "#E8DFD0"],
    sections: [
      { label: "Hero", description: "Dark green with floating app icons. Serif italic + sans-serif mix. Doodle line animation." },
      { label: "App Grid + Logo Bar", description: "Shows every app it works with. Visual proof over words." },
      { label: "Speed Comparison", description: "45 wpm vs 235 wpm. Simple, devastating stat." },
      { label: "Use Cases", description: "Audience pills: consultants, customer support, etc. Shows breadth." },
      { label: "AI Auto Edits", description: "Product screenshot with blurred cinematic bg. Feature as scene." },
      { label: "Dictionary + Snippets", description: "Side-by-side product features. Dark cards, clean UI." },
      { label: "Tones + Languages", description: "Personality per app, 100+ languages. Playful carousel." },
      { label: "Love Letters", description: "Testimonials framed as love letters. Emotionally ownable." },
      { label: "Final CTA", description: "Handwritten 'Start flowing...' with doodle animation." },
    ],
    notes: `• Warm neutral base (beige/off-white) alternating with dark sections
• Strong sense of motion: curved paths, flowing lines, waveforms
• Floating app icons along motion paths create depth and context
• Dark green hero transitions to warm cream/beige
• Mix of serif italic and clean sans-serif creates personality
• Hand-drawn doodle lines as connective tissue between sections
• Cinematic blurred photography as section backgrounds
• Product UI overlaid on real-world imagery, not flat mockups
• Playful but controlled, personality through micro-details
• Speed stat (45 vs 235 wpm) is the entire pitch in one visual
• Testimonials reframed as "love letters" makes social proof personal
• Yellow accent used sparingly for warmth and highlights
• Microanimations on doodle lines and floating elements
• Rounded elements, clean cards, slight shadows for depth
• Slightly expressive headlines but still readable
• "Start flowing..." in handwritten style adds human touch to CTA
• Fast, polished, not chaotic. Feels like a product that enjoys being used`,
  },
  {
    id: "discord-01",
    title: "Group Chat That's All Fun & Games",
    client: "Discord",
    clientUrl: "https://discord.com",
    category: "Consumer",
    thumbnail:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/w_1920,h_1080,c_crop,g_north,q_90/oolala/discord-landing.jpg",
    fullImage:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/discord-landing.jpg",
    tags: ["Consumer", "Social", "Gaming", "Design", "Illustration", "3D", "Playful", "Closing CTA", "Copywriting"],
    colors: ["#5865F2", "#4752C4", "#EB459E", "#57F287", "#1E1F3B"],
    sections: [
      { label: "Hero", description: "Bold condensed type, 3D characters, floating UI elements. Pure energy." },
      { label: "Feature Cards", description: "Rounded gradient cards with product screenshots. Each feature is a scene." },
      { label: "Marquee Strip", description: "HANG OUT / TALK / PLAY / CHAT scrolling banner. Brand as motion." },
      { label: "Social Proof Sections", description: "Real video calls, screen shares. Authentic not staged." },
      { label: "Platform Section", description: "Xbox logo, cross-platform message. Gaming credibility." },
      { label: "Closing CTA", description: "'You can't scroll anymore. Better go chat.' Cheeky, self-aware, perfect." },
    ],
    notes: `• Blue to purple gradient background, soft glow and depth throughout
• Slightly cosmic, game-like environment feels like a digital world
• 3D illustrated characters with personality, friendly and expressive
• Floating elements and layered depth create immersive scenes
• Product UI shown inside rounded gradient cards, not flat screenshots
• Bold condensed uppercase headlines create energy and attitude
• Scrolling marquee strip ("HANG OUT / TALK / PLAY / CHAT") breaks rhythm
• Real video call screenshots show authentic usage, not staged
• Each section is a self-contained scene with its own color shift
• Copy is cheeky, casual, gen-z native: "Better go chat"
• Pink, green, blue accents pop against deep indigo
• Rounded containers, soft shadows, smooth friendly shapes
• 3D + 2D mix feels premium but accessible
• Gaming DNA in every detail without being exclusionary
• Closing CTA is self-aware and memorable: "You can't scroll anymore"
• Social, fun, welcoming, lively but not chaotic`,
  },
  {
    id: "polyai-01",
    title: "Own Every Conversation",
    client: "PolyAI",
    clientUrl: "https://poly.ai",
    category: "AI Tools",
    thumbnail:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/w_1920,h_1080,c_crop,g_north,q_90/oolala/polyai-landing.jpg",
    fullImage:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/polyai-landing.jpg",
    tags: ["AI Tools", "Enterprise", "Voice AI", "Founder Led", "Product Film", "Copywriting", "Cinematic", "Design"],
    colors: ["#0A0A0A", "#C8FF00", "#2C2C2C", "#FFFFFF", "#4A4A4A"],
    sections: [
      { label: "Hero + Celebrity", description: "Gordon Ramsay in a kitchen. Cinematic photography, not stock. Celebrity as trust signal." },
      { label: "Logo Bar", description: "Whitbread, Simplyhealth, Boyd, VW. Enterprise-grade social proof." },
      { label: "Product Film Section", description: "'Finally. Someone who f*ing listens.' Bold copy with embedded video. Founder personality." },
      { label: "Stats Grid", description: "15pt CSAT, $7.2M revenue, 60% reduction, 75% resolved. Numbers that sell." },
      { label: "Agent Studio", description: "Product UI shown in dark card. 'Built for millions, tuned for one.' Great line." },
      { label: "Video Testimonials", description: "Horizontal scroll of real customer videos. Authentic, not polished." },
      { label: "Quote Cards", description: "Enterprise testimonials with titles and logos. Trust at C-level." },
      { label: "Closing CTA", description: "'At your command.' Neon lime gradient bg. Confident, not desperate." },
      { label: "Resources", description: "'The last word' — Forrester report, buying guide, Gordon Ramsay case study." },
    ],
    notes: `• Dark background (charcoal/black) with neon lime (#C8FF00) as accent
• Real human photography: celebrity (Gordon Ramsay), customers, professionals
• Cinematic hero photography, not illustration or UI
• Celebrity endorsement as pattern interrupt, instant credibility
• Bold irreverent copywriting: "Finally. Someone who f*ing listens"
• Product UI shown clearly in dark cards with subtle glow
• Stats in structured grid: large numbers, minimal labels, outcome-driven
• Video testimonials in horizontal scroll, real people not actors
• Large testimonial blocks with C-suite titles and company logos
• Neon lime gradient for CTA section creates visual climax
• Structured modular layout: cards, sections, clear hierarchy
• Founder-led energy: confident, slightly edgy, not passive corporate
• Enterprise trust: logos, Forrester report, C-level quotes
• Resources section shows thought leadership, not just product
• Trustworthy, professional, results-focused, slightly bold`,
  },
  {
    id: "handshake-01",
    title: "Show Up, Get Hired",
    client: "Handshake",
    clientUrl: "https://joinhandshake.com",
    category: "Career Tech",
    thumbnail:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/w_1920,h_1080,c_crop,g_north,q_90/oolala/handshake-landing.jpg",
    fullImage:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/handshake-landing.jpg",
    tags: ["Career Tech", "Gen Z", "Consumer", "Playful", "Bold Typography", "Photography", "Closing CTA", "Copywriting", "Design"],
    colors: ["#1A1A1A", "#D4E94E", "#C4B5F5", "#F5F0E0", "#FFFFFF"],
    sections: [
      { label: "Hero + Photography", description: "Real student photo in ivy/greenery. Bold condensed headline. Feels physical, not digital." },
      { label: "Sign-Up Bar", description: "Inline email input below hero. Immediate action, no scroll needed." },
      { label: "Marquee Logo Strip", description: "NVIDIA, Spotify, Meta, Google, Salesforce, Morgan Stanley. Company names + job titles scrolling. Overwhelming breadth." },
      { label: "How It Works", description: "Three phone mockups: Explore, Feed, Events. Product shown in context, not flat." },
      { label: "Get the App CTA", description: "Lime pill button. Simple, clear, mobile-first." },
      { label: "Testimonials", description: "Lavender bg, real student photos, direct quotes with name/university/class year. Authentic, not corporate." },
      { label: "Closing CTA", description: "'START BUILDING YOUR FUTURE' in bold condensed type. Email input + floating phone/stickers. Energetic, gen-z native." },
      { label: "Footer", description: "Dark bg, 'The career network for the AI economy', app store badges, full nav links, oversized wordmark." },
    ],
    notes: `• Bold, youth-focused landing page that feels energetic, modern, and culturally relevant
• Oversized condensed typography, headlines feel like posters not webpages
• Editorial-inspired layout with asymmetrical composition and dynamic spacing
• Bright accent colors: lime green (#D4E94E), lavender (#C4B5F5), deep teal, high contrast
• Dark charcoal/black base lets accent colors punch hard
• Real photography of young people: candid, active, expressive moments, not stock
• Ivy/greenery in hero creates physical, campus-like atmosphere
• Minimal illustrations, photography carries the visual weight
• Large typography blocks mixed with clean product areas
• Scrolling marquee of company names + job roles as social proof, overwhelming breadth
• Phone mockups shown at angle with depth, rounded cards, mobile-first treatment
• UI is simple and secondary to the brand energy, minimal decoration
• Lavender/purple section for testimonials breaks the dark/lime rhythm
• Student testimonials with real names, universities, class years, authentic not corporate
• Lime-yellow used for CTAs, highlights, active states
• Closing CTA has floating 3D phone + sticker elements, playful energy
• Oversized wordmark in footer is a brand statement, not navigation
• Heavy condensed sans-serif with bold hierarchy, poster-grade display type
• Email sign-up appears twice (hero + closing), low friction
• Gen-Z voice: direct, confident, no corporate fluff
• Overall feel: youthful, confident, social, forward-moving, energetic but intentional
• Career platform that feels like a social network, not a job board`,
  },
];
