export interface SectionEntry {
  id: string;
  image: string;
  images?: string[];
  video?: string;
  source: string;
  sourceUrl?: string;
  sectionType: string;
  why: string;
}

export const sectionEntries: SectionEntry[] = [
  {
    id: "wispr-ask-ai",
    image:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/sections/wispr-ask-ai.jpg",
    source: "Wispr Flow",
    sourceUrl: "https://wisprflow.ai",
    sectionType: "Social Proof",
    why: "In 2026, people ask AI before they buy anything. Wispr is the first landing page to acknowledge that. Instead of fighting it, they built it into the page. Surprised nobody else thought of this sooner.",
  },
  {
    id: "wispr-compliance",
    image:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/sections/wispr-compliance.jpg",
    source: "Wispr Flow",
    sourceUrl: "https://wisprflow.ai",
    sectionType: "Trust",
    why: "Everyone says 'we're secure.' Wispr actually proves it. Third-party independent auditing, not self-certified. And they link the compliance report right there. No hiding. Most companies treat security as a footnote badge. This treats it as a headline.",
  },
  {
    id: "wispr-team-savings",
    image:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/sections/wispr-team-savings.jpg",
    source: "Wispr Flow",
    sourceUrl: "https://wisprflow.ai",
    sectionType: "Pricing",
    why: "Instead of a static pricing table, they built a calculator. Slide your team size, set hourly rate, and it shows exactly how much you save. Makes the ROI personal and undeniable. Nobody scrolls past their own money.",
  },
  {
    id: "plum-setting-standard",
    image:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/sections/plum-setting-standard.jpg",
    source: "Plum",
    sourceUrl: "https://www.plumhq.com",
    sectionType: "Social Proof",
    why: "Awards + stats in one section. Not just 'trusted by X companies' but actual third-party recognition (Forbes Asia 100, LinkedIn Top Startups) paired with hard numbers. Layered credibility that builds on itself.",
  },
  {
    id: "plum-founder-letter",
    image:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/sections/plum-founder-letter.jpg",
    source: "Plum",
    sourceUrl: "https://www.plumhq.com",
    sectionType: "Founder Letter",
    why: "Founder letters aren't new. What makes this one special is the execution. Hand-painted illustrations flanking the letter, not stock photos. The art style matches the brand's warmth. Real signatures, not typed names. The illustration does the emotional work, the letter does the rational work. Design elevates a common pattern into something memorable.",
  },
  {
    id: "plum-reactive-scroll",
    image:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/sections/plum-reactive-scroll-1.jpg",
    images: [
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/sections/plum-reactive-scroll-1.jpg",
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/sections/plum-reactive-scroll-2.jpg",
    ],
    source: "Plum",
    sourceUrl: "https://www.plumhq.com",
    sectionType: "Stats",
    why: "The illustration and the stat swap on scroll but the layout stays pinned. 71% chronic disease risk, 40% higher costs from delayed intervention. Each scroll state is a different story, same frame. Keeps you anchored while the data hits you one at a time. Most stats sections dump everything at once. This one paces the impact.",
  },
  {
    id: "polyai-brand-film",
    image:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/sections/polyai-brand-film.jpg",
    source: "PolyAI",
    sourceUrl: "https://poly.ai",
    sectionType: "Brand Film",
    why: "A full brand film with Gordon Ramsay on the second fold. Not buried in a resources page, not a YouTube link. Right there in the scroll. The headline 'Finally. Someone who f**ing listens.' sets the tone before you even hit play. Celebrity + irreverent copy + immediate video placement. Most B2B companies hide their best content. PolyAI leads with it.",
  },
  {
    id: "polyai-feature-showcase",
    image:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/sections/polyai-brand-film.jpg",
    video:
      "https://res.cloudinary.com/dkdmhkfey/video/upload/q_auto,f_auto/oolala/sections/polyai-brand-film-video.mp4",
    source: "PolyAI",
    sourceUrl: "https://poly.ai",
    sectionType: "Feature Showcase",
    why: "Instead of listing features in cards or bullet points, they show the product in motion. Auto-playing video that walks you through the feature without you clicking anything. You see it working before you decide to care. Most feature sections are static. This one moves.",
  },
];
