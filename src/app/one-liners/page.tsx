import { oneLiners, sections } from "@/lib/one-liners";
import { PageNav } from "@/components/page-nav";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "best one-liners 2026",
  description:
    "Curated collection of the best one-liners from landing pages in 2026. Reusable templates for your own copy.",
};

export default function OneLinersPage() {
  const grouped = sections
    .map((s) => ({
      section: s,
      items: oneLiners.filter((ol) => ol.section === s),
    }))
    .filter((g) => g.items.length > 0);

  let counter = 0;

  return (
    <>
      <PageNav active="/one-liners" />

      <section className="flex flex-col items-center text-center px-6 py-24 lg:py-32">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.95]">
          best one-liners
          <br />
          2026
        </h1>
        <p className="mt-6 text-sm text-muted leading-relaxed">
          stolen from the best landing pages.
          <br />
          templatized for you.
        </p>
      </section>

      <main className="px-6 sm:px-10 lg:px-16 pb-24 flex flex-col gap-16">
        {grouped.map((group) => (
          <section key={group.section}>
            <h2 className="text-xs text-muted uppercase tracking-widest mb-6 border-b border-surface-light pb-3">
              {group.section}
            </h2>
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
              {group.items.map((item) => {
                counter++;
                return (
                  <div
                    key={item.id}
                    className={`border border-surface-light flex flex-col justify-between break-inside-avoid ${item.image ? "" : "p-6 aspect-square"}`}
                  >
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.line}
                        className="w-full h-auto"
                      />
                    )}

                    <div className={`flex flex-col justify-between flex-1 ${item.image ? "p-5" : ""}`}>
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="text-xs text-muted font-mono">
                          {String(counter).padStart(2, "0")}
                        </span>
                        <a
                          href={item.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-muted hover:text-accent transition-colors"
                        >
                          {item.source} ↗
                        </a>
                      </div>

                      {!item.image && (
                        <p className="text-2xl sm:text-3xl font-bold tracking-tight text-accent">
                          &ldquo;{item.line}&rdquo;
                        </p>
                      )}

                      <div className={item.image ? "mt-3" : ""}>
                        <p className="text-xs text-muted uppercase tracking-wider mb-1">
                          template
                        </p>
                        <p className="text-sm text-foreground font-mono">
                          {item.template}
                        </p>
                        <p className="text-xs text-muted leading-relaxed mt-2">
                          {item.reusability}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </main>
    </>
  );
}
