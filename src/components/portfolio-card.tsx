"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import type { LandingPage } from "@/lib/data";

export function PortfolioCard({
  item,
  onSelect,
}: {
  item: LandingPage;
  onSelect: (item: LandingPage) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [flashing, setFlashing] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleClick = () => {
    setFlashing(true);
    setTimeout(() => {
      setFlashing(false);
      onSelect(item);
    }, 150);
  };

  return (
    <div
      ref={ref}
      className="group cursor-pointer"
      onClick={handleClick}
    >
      {/* Screenshot frame */}
      <div className={`relative transition-transform duration-200 ease-out ${flashing ? "scale-[0.92] opacity-90" : ""}`}>
        {/* Dashed selection border */}
        <div className={`absolute inset-0 border border-dashed pointer-events-none transition-all z-10 ${flashing ? "border-accent inset-1" : "border-muted/20 group-hover:border-accent/40"}`} />

        {/* Corner handles */}
        <div className={`absolute -top-1 -left-1 w-2 h-2 transition-all z-10 ${flashing ? "bg-accent w-2.5 h-2.5" : "bg-muted/30 group-hover:bg-accent"}`} />
        <div className={`absolute -top-1 -right-1 w-2 h-2 transition-all z-10 ${flashing ? "bg-accent w-2.5 h-2.5" : "bg-muted/30 group-hover:bg-accent"}`} />
        <div className={`absolute -bottom-1 -left-1 w-2 h-2 transition-all z-10 ${flashing ? "bg-accent w-2.5 h-2.5" : "bg-muted/30 group-hover:bg-accent"}`} />
        <div className={`absolute -bottom-1 -right-1 w-2 h-2 transition-all z-10 ${flashing ? "bg-accent w-2.5 h-2.5" : "bg-muted/30 group-hover:bg-accent"}`} />

        {/* Mid-edge handles */}
        <div className={`absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 transition-colors z-10 ${flashing ? "bg-accent" : "bg-muted/20 group-hover:bg-accent/60"}`} />
        <div className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 transition-colors z-10 ${flashing ? "bg-accent" : "bg-muted/20 group-hover:bg-accent/60"}`} />
        <div className={`absolute top-1/2 -left-1 -translate-y-1/2 w-1.5 h-1.5 transition-colors z-10 ${flashing ? "bg-accent" : "bg-muted/20 group-hover:bg-accent/60"}`} />
        <div className={`absolute top-1/2 -right-1 -translate-y-1/2 w-1.5 h-1.5 transition-colors z-10 ${flashing ? "bg-accent" : "bg-muted/20 group-hover:bg-accent/60"}`} />

        {/* Crosshair */}
        <span className={`absolute top-2 left-3 text-[10px] select-none pointer-events-none transition-colors z-10 ${flashing ? "text-accent" : "text-muted/20 group-hover:text-accent/50"}`}>+</span>

        {/* Image */}
        <div className="relative bg-surface overflow-hidden">
          {isVisible ? (
            <Image
              src={item.thumbnail}
              alt={item.title}
              width={800}
              height={450}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full aspect-[16/9] animate-pulse bg-surface-light" />
          )}
        </div>

        {/* Screenshotted badge — on hover */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-accent px-2 py-1 text-[10px] font-medium text-background opacity-0 group-hover:opacity-100 transition-opacity z-10">
          screenshotted
          <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
            <path d="M5 2h14a1 1 0 0 1 1 1v19.143a.5.5 0 0 1-.766.424L12 18.03l-7.234 4.536A.5.5 0 0 1 4 22.143V3a1 1 0 0 1 1-1z" />
          </svg>
        </div>
      </div>

      {/* Info */}
      <div className="mt-3">
        <h3 className="text-sm font-medium text-foreground">{item.title}</h3>
        <p className="text-xs text-muted mt-0.5">
          by{" "}
          {item.clientUrl ? (
            <a
              href={item.clientUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
              onClick={(e) => e.stopPropagation()}
            >
              @{item.client.toLowerCase().replace(/\s/g, "")}
            </a>
          ) : (
            <span className="text-accent">@{item.client.toLowerCase().replace(/\s/g, "")}</span>
          )}
        </p>
      </div>

      {/* Tags */}
      <div className="mt-2 flex flex-wrap gap-1.5">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-surface-light px-2 py-0.5 text-[10px] text-muted"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Color palette */}
      {item.colors && (
        <div className="mt-3 flex gap-1">
          {item.colors.map((color) => (
            <div
              key={color}
              className="w-5 h-5 border border-surface-light"
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
      )}

    </div>
  );
}
