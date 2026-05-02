"use client";

import { useState, useMemo } from "react";
import type { LandingPage } from "@/lib/data";
import { PortfolioCard } from "./portfolio-card";
import { Lightbox } from "./lightbox";

export function PortfolioGrid({ items }: { items: LandingPage[] }) {
  const [selected, setSelected] = useState<LandingPage | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const categories = useMemo(() => {
    const cats = Array.from(new Set(items.map((i) => i.category)));
    return ["All", ...cats];
  }, [items]);

  const filtered = useMemo(() => {
    if (activeFilter === "All") return items;
    return items.filter((i) => i.category === activeFilter);
  }, [items, activeFilter]);

  return (
    <>
      {/* Filter bar */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              activeFilter === cat
                ? "bg-accent text-background"
                : "text-muted hover:text-foreground border border-surface-light hover:border-muted/40"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <PortfolioCard key={item.id} item={item} onSelect={setSelected} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-muted py-16 text-sm">
          nothing here yet.
        </p>
      )}

      {selected && (
        <Lightbox item={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
