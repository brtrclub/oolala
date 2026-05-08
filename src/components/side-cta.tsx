"use client";

import { useState } from "react";

export function SideCTA() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Tab */}
      <button
        onClick={() => setOpen(true)}
        className="fixed right-0 top-1/2 -translate-y-1/2 z-50 bg-accent text-background text-xs font-bold uppercase tracking-widest px-3 py-6 hover:px-4 transition-all shadow-lg"
        style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
      >
        work with us →
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/60"
          onClick={() => setOpen(false)}
        >
          <div
            className="absolute right-0 top-0 h-full w-full max-w-sm bg-background border-l border-surface-light p-8 flex flex-col justify-center gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-muted hover:text-foreground text-sm"
            >
              ✕
            </button>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              we design your
              <br />
              landing pages
              <br />
              &amp; ads.
            </h2>

            <p className="text-base text-foreground/60 font-medium italic">
              with taste, not templates.
            </p>

            <div className="flex flex-col gap-3 mt-4">
              <a
                href="https://cal.com/vasundhra/pmm"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent text-background px-5 py-2.5 text-sm font-medium text-center hover:bg-accent/90 transition-colors"
              >
                book a call
              </a>
              <a
                href="mailto:vasundhra@evrything.online"
                className="border border-surface-light text-foreground px-5 py-2.5 text-sm font-medium text-center hover:border-accent hover:text-accent transition-colors"
              >
                email vasundhra@evrything.online
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
