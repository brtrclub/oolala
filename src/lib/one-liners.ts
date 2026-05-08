export interface OneLiner {
  id: string;
  line: string;
  image?: string;
  source: string;
  sourceUrl?: string;
  section: string;
  template: string;
  reusability: string;
}

export const sections = [
  "Hero",
  "Testimonial",
  "CTA",
  "Stats",
  "Feature",
  "Demo",
] as const;

export type Section = (typeof sections)[number];

export const oneLiners: OneLiner[] = [
  {
    id: "wispr-01",
    line: "Don't Type, Just Speak",
    source: "Wispr Flow",
    sourceUrl: "https://wisprflow.ai",
    section: "Hero",
    template: "Don't [old way], Just [new way]",
    reusability:
      "Hero headline for any product that replaces a manual, slow, or outdated process with something effortless. Works when the contrast between old and new is immediately understood.",
  },
  {
    id: "wispr-02",
    line: "Love Letters to Flow",
    source: "Wispr Flow",
    sourceUrl: "https://wisprflow.ai",
    section: "Testimonial",
    template: "[Emotional noun] to [Product/Experience]",
    reusability:
      "Testimonial section headline that reframes reviews as personal, emotional endorsements. Works when your users genuinely love the product and you want social proof to feel intimate, not corporate.",
  },
  {
    id: "wispr-03",
    line: "Experience the magic of Wispr Flow",
    image:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/one-liners/wispr-experience-magic.jpg",
    source: "Wispr Flow",
    sourceUrl: "https://wisprflow.ai",
    section: "Demo",
    template: "Experience the [emotion] of [Product]",
    reusability:
      "Product demo walkthrough headline. Works when you want users to try the product, not just read about it. Frames the demo as an experience, not a tutorial. Best for tools where the aha-moment is in using it.",
  },
  {
    id: "wispr-04",
    line: "A new superpower.",
    image:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/one-liners/wispr-new-superpower.jpg",
    source: "Wispr Flow",
    sourceUrl: "https://wisprflow.ai",
    section: "CTA",
    template: "A new [aspirational noun].",
    reusability:
      "Closing CTA headline that elevates the product from a tool to an identity. Works when the product genuinely changes how someone works or lives. Three words, massive confidence.",
  },
  {
    id: "cursor-01",
    line: "Better context, better code",
    source: "Cursor",
    sourceUrl: "https://cursor.com",
    section: "Feature",
    template: "Better [input], better [output]",
    reusability:
      "Feature headline that frames a cause-and-effect relationship. Works when the product's value is a direct upgrade in quality based on what it receives. Simple, logical, undeniable.",
  },
  {
    id: "wispr-05",
    line: "Keyboards don't work for everyone",
    source: "Wispr Flow",
    sourceUrl: "https://wisprflow.ai",
    section: "Feature",
    template: "[Assumed default] don't work for everyone",
    reusability:
      "Challenges an assumption everyone takes for granted. Works when your product serves an underserved audience or replaces something people thought was the only way. Empathy as a headline.",
  },
  {
    id: "wispr-06",
    line: "Speeds up every part of your sales cycle",
    image:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/one-liners/wispr-speeds-up.jpg",
    source: "Wispr Flow",
    sourceUrl: "https://wisprflow.ai",
    section: "Feature",
    template: "Speeds up every part of your [workflow]",
    reusability:
      "Feature headline that claims total coverage. Works when the product touches multiple steps of a process, not just one. 'Every part' does the heavy lifting.",
  },
  {
    id: "wispr-07",
    line: "Your speed advantage",
    image:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/one-liners/wispr-speed-advantage.jpg",
    source: "Wispr Flow",
    sourceUrl: "https://wisprflow.ai",
    section: "Testimonial",
    template: "Your [benefit] advantage",
    reusability:
      "Testimonial section headline that frames the product as a competitive edge, not just a feature. Makes the user feel like they're ahead of everyone else. Works when speed, quality, or access is the core value.",
  },
  {
    id: "plum-01",
    line: "We're setting the standard",
    image:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/sections/plum-setting-standard.jpg",
    source: "Plum",
    sourceUrl: "https://www.plumhq.com",
    section: "Stats",
    template: "We're [verb]ing the [industry noun]",
    reusability:
      "Stats section headline that positions you as the category leader, not just a player. Works when you have the awards and numbers to back it up. Confident without being arrogant.",
  },
  {
    id: "plum-02",
    line: "Full spectrum healthcare for the full spectrum of your talent's needs",
    source: "Plum",
    sourceUrl: "https://www.plumhq.com",
    section: "Hero",
    template: "Full spectrum [product] for the full spectrum of your [audience]'s needs",
    reusability:
      "Hero headline that uses repetition to hammer completeness. 'Full spectrum' as a phrase is the differentiator here. It promises no gaps, no half-measures. The mirror structure makes it stick. Works when your product covers everything and you want that to be the message.",
  },
  {
    id: "plum-03",
    line: "Reactive healthcare isn't enough anymore",
    source: "Plum",
    sourceUrl: "https://www.plumhq.com",
    section: "Feature",
    template: "Reactive [outcome] isn't enough anymore",
    reusability:
      "Feature headline that kills the status quo in one line. Frames the entire industry as outdated without naming competitors. Works when your product is proactive where others are reactive. The word 'anymore' adds urgency.",
  },
  {
    id: "plum-04",
    line: "Healthier teams start with intelligent health checkups",
    source: "Plum",
    sourceUrl: "https://www.plumhq.com",
    section: "Feature",
    template: "[Better outcome] starts with [your product's approach]",
    reusability:
      "Feature headline that connects the end goal to the first step. Positions your product as the starting point of a bigger transformation. Works when you want to shift the conversation from features to outcomes.",
  },
  {
    id: "discord-01",
    line: "Group chat that's all fun & games",
    source: "Discord",
    sourceUrl: "https://discord.com",
    section: "Hero",
    template: "[Product category] that's all [emotion] & [emotion]",
    reusability:
      "Hero headline that redefines a boring category with personality. Takes something functional (group chat) and makes it feel like a vibe. Works when your product is in a crowded space and tone is your differentiator.",
  },
  {
    id: "discord-02",
    line: "You can't scroll anymore. Better go chat.",
    image:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/one-liners/discord-cant-scroll.jpg",
    source: "Discord",
    sourceUrl: "https://discord.com",
    section: "CTA",
    template: "You can't [current action] anymore. Better go [product action].",
    reusability:
      "Closing CTA that breaks the fourth wall. Self-aware, cheeky, and impossible to ignore. Works when your brand has personality and the page is long enough that the user literally has nowhere else to scroll.",
  },
  {
    id: "handshake-01",
    line: "For people who are (or have been) in your shoes",
    source: "Handshake",
    sourceUrl: "https://joinhandshake.com",
    section: "Testimonial",
    template: "For people who are (or have been) in your [situation]",
    reusability:
      "Testimonial section headline that creates instant relatability. The parenthetical '(or have been)' widens the audience without losing specificity. Works when your users share a common life stage or experience and you want social proof to feel peer-to-peer.",
  },
  {
    id: "dataloop-01",
    line: "Don't let data be a bottleneck",
    image:
      "https://res.cloudinary.com/dkdmhkfey/image/upload/q_90/oolala/one-liners/dataloop-bottleneck.jpg",
    source: "Dataloop",
    sourceUrl: "https://dataloop.ai",
    section: "Hero",
    template: "Don't let [core resource] be a bottleneck",
    reusability:
      "Hero headline that names the pain directly. Positions your product as the thing that unblocks the pipeline. Works when your audience already knows the bottleneck exists and is frustrated by it. No explanation needed, just recognition.",
  },
  {
    id: "dataloop-02",
    line: "A home for (all) your models",
    source: "Dataloop",
    sourceUrl: "https://dataloop.ai",
    section: "Feature",
    template: "A home for (all) your [assets]",
    reusability:
      "Feature headline that promises consolidation. The parenthetical '(all)' quietly emphasizes completeness without being loud. Works when your product replaces multiple tools or scattered workflows with one place.",
  },
  {
    id: "cleanlab-01",
    line: "Keep AI mistakes away from your customers",
    source: "Cleanlab",
    sourceUrl: "https://cleanlab.ai",
    section: "Hero",
    template: "Keep [risk] away from your [audience]",
    reusability:
      "Hero headline that sells protection, not features. Frames the product as a shield between you and damage. Works when the cost of failure is high and your audience cares more about what doesn't happen than what does.",
  },
];
