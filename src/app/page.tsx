"use client";

import { useState } from "react";
import { landingPages } from "@/lib/data";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { Navbar } from "@/components/navbar";
import { ScreenshotOverlay } from "@/components/screenshot-overlay";
import Script from "next/script";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "oolala",
  url: "https://oolala.space",
  description:
    "Curated collection of the best landing pages in 2026. Screenshotted from the internet.",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://oolala.space/?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

const collectionJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Best Landing Pages 2026",
  description:
    "A curated gallery of the best landing page designs from 2026, organized by industry, style, and design pattern.",
  url: "https://oolala.space",
  numberOfItems: landingPages.length,
  hasPart: landingPages.map((page) => ({
    "@type": "CreativeWork",
    name: page.title,
    creator: { "@type": "Organization", name: page.client },
    url: page.clientUrl,
    keywords: page.tags.join(", "),
  })),
};

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [screenshotActive, setScreenshotActive] = useState(false);

  const triggerScreenshot = () => {
    setScreenshotActive(true);
    setTimeout(() => setScreenshotActive(false), 1500);
  };

  const filtered = searchQuery
    ? landingPages.filter((item) => {
        const q = searchQuery.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.client.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q)) ||
          item.sections?.some((s) => s.label.toLowerCase().includes(q)) ||
          item.notes?.toLowerCase().includes(q)
        );
      })
    : landingPages;

  return (
    <>
      <Script
        id="website-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Script
        id="collection-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      <ScreenshotOverlay active={screenshotActive} />
      <Navbar onSearch={setSearchQuery} onScreenshot={triggerScreenshot} />

      {/* Hero */}
      <section className="flex flex-col items-center text-center px-6 py-24 lg:py-32">
        <h1 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight leading-[0.95]">
          internet
          <br />
          taste club
          <span className="text-accent text-xl sm:text-2xl align-top ml-1">&#x2510;</span>
        </h1>

        <h2 className="sr-only">Best Landing Page Inspiration 2026 — Curated Design Gallery</h2>

        <p className="mt-6 text-sm text-muted leading-relaxed">
          curated, not generated.
          <br />
          good taste only.
        </p>

        <button
          onClick={triggerScreenshot}
          className="mt-8 flex items-center gap-2 bg-accent text-background px-5 py-2.5 text-sm font-medium hover:bg-accent/90 transition-colors"
        >
          <span>+</span>
          <span>screenshot something</span>
        </button>

        {/* Members */}
        <div className="mt-12 flex items-center gap-3">
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="w-7 h-7 rounded-full bg-surface-light border-2 border-background"
              />
            ))}
          </div>
          <div className="text-xs text-muted text-left">
            <span className="text-foreground font-medium">2,943</span> members
            <br />
            curating taste together
          </div>
        </div>
      </section>

      {/* Grid */}
      <main id="grid" className="px-6 sm:px-10 lg:px-16 pb-16 scroll-mt-16">
        <PortfolioGrid items={filtered} />
      </main>

      <footer className="border-t border-surface-light mx-6 sm:mx-10 lg:mx-16 mt-16 py-20 flex flex-col items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-accent animate-pulse" />
          <p className="text-lg sm:text-xl font-bold text-foreground">
            new screenshots every 2 days
          </p>
          <div className="w-2 h-2 bg-accent animate-pulse" />
        </div>
        <p className="text-xs text-muted">curated. not generated.</p>
      </footer>
    </>
  );
}
