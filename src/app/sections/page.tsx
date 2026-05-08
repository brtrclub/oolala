"use client";

import { sectionEntries } from "@/lib/sections";
import { PageNav } from "@/components/page-nav";

export default function SectionsPage() {
  return (
    <>
      <PageNav active="/sections" />

      <section className="flex flex-col items-center text-center px-6 py-24 lg:py-32">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.95]">
          best sections
          <br />
          2026
        </h1>
        <p className="mt-6 text-sm text-muted leading-relaxed">
          the sections worth stealing.
          <br />
          design or value, never boring.
        </p>
      </section>

      <main className="px-6 sm:px-10 lg:px-16 pb-24">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-12 space-y-12">
          {sectionEntries.map((item, index) => (
            <div key={item.id} className="group break-inside-avoid">
              <div className="relative bg-surface overflow-hidden border border-surface-light">
                {item.video ? (
                  <video
                    src={item.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-auto"
                  />
                ) : (
                  (item.images || [item.image]).map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt={`${item.source} — ${item.sectionType}${item.images ? ` (${i + 1})` : ""}`}
                      className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ))
                )}
              </div>

              <div className="mt-3">
                <div className="flex items-baseline gap-2">
                  <span className="text-xs text-muted font-mono">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs text-accent uppercase tracking-wider">
                    {item.sectionType}
                  </span>
                </div>
                <p className="text-xs text-muted mt-0.5">
                  by{" "}
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    @{item.source.toLowerCase().replace(/\s/g, "")}
                  </a>
                </p>
              </div>

              <p className="text-xs text-muted leading-relaxed mt-2">
                {item.why}
              </p>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
