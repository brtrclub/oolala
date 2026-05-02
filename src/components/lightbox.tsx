"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { LandingPage } from "@/lib/data";
import { WaitlistForm } from "@/components/waitlist-form";

export function Lightbox({
  item,
  onClose,
}: {
  item: LandingPage;
  onClose: () => void;
}) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setMounted(true));

    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-start justify-center overflow-y-auto transition-colors duration-150 ${mounted ? "bg-background/95" : "bg-transparent"}`}
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-3xl mx-4 my-8 transition-all duration-200 ease-out ${mounted ? "opacity-100 scale-100" : "opacity-0 scale-[0.95]"}`}
        style={{ transformOrigin: "center top" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={onClose}
            className="text-muted hover:text-foreground transition-colors text-sm"
          >
            ← back
          </button>
          <button className="text-muted hover:text-foreground">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" />
            </svg>
          </button>
        </div>

        {/* Image with screenshot frame */}
        <div className="relative">
          <div className="absolute inset-0 border border-dashed border-accent/40 pointer-events-none z-10" />

          <div className="absolute -top-1 -left-1 w-2.5 h-2.5 bg-accent z-10" />
          <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-accent z-10" />
          <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 bg-accent z-10" />
          <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-accent z-10" />

          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-accent z-10" />
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-accent z-10" />
          <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-accent z-10" />
          <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-accent z-10" />

          <span className="absolute top-2 left-3 text-accent/50 text-xs select-none pointer-events-none z-10">+</span>

          <span className="absolute -top-3 right-4 bg-accent px-2 py-0.5 text-[10px] font-mono text-background z-10">
            {item.id}.png
          </span>

          <div className="relative bg-surface overflow-hidden">
            {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center min-h-[300px]">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-surface-light border-t-accent" />
              </div>
            )}
            <Image
              src={item.fullImage}
              alt={item.title}
              width={1920}
              height={10717}
              className="w-full h-auto"
              quality={90}
              priority
              onLoad={() => setImageLoaded(true)}
            />
          </div>

          <span className="absolute -bottom-5 left-0 text-[9px] font-mono text-muted/40">
            1920×10717
          </span>
          <span className="absolute -bottom-5 right-0 text-[9px] font-mono text-muted/40">
            screenshotted
          </span>
        </div>

        {/* Title + author */}
        <div className="mt-8">
          <h2 className="text-lg font-medium">{item.title}</h2>
          <p className="text-sm text-muted mt-1">
            by{" "}
            {item.clientUrl ? (
              <a
                href={item.clientUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                @{item.client.toLowerCase().replace(/\s/g, "")}
              </a>
            ) : (
              <span className="text-accent">@{item.client.toLowerCase().replace(/\s/g, "")}</span>
            )}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-4">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="border border-surface-light px-3 py-1 text-xs text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Color palette */}
        {item.colors && (
          <div className="mt-4 flex gap-1">
            {item.colors.map((color) => (
              <div
                key={color}
                className="w-6 h-6 border border-surface-light"
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>
        )}

        {/* Sections */}
        {item.sections && item.sections.length > 0 && (
          <div className="mt-6 border-t border-surface-light pt-4">
            <p className="text-xs text-accent mb-3">sections</p>
            <div className="space-y-2">
              {item.sections.map((section, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-[10px] font-mono text-muted/40 mt-0.5 w-4 shrink-0">{i + 1}</span>
                  <div>
                    <span className="text-xs font-medium text-foreground">{section.label}</span>
                    {section.description && (
                      <p className="text-[11px] text-muted mt-0.5">{section.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Notes to AI */}
        {item.notes && (
          <div className="mt-6 border-t border-surface-light pt-4">
            <p className="text-xs text-accent mb-2">notes to AI</p>
            <p className="text-sm text-muted leading-relaxed whitespace-pre-line">{item.notes}</p>
          </div>
        )}

        {/* Waitlist form */}
        <WaitlistForm />
      </div>
    </div>
  );
}
