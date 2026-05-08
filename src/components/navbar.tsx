"use client";

import { OOLogo } from "@/components/oo-logo";

export function Navbar({
  onSearch,
  onScreenshot,
}: {
  onSearch?: (query: string) => void;
  onScreenshot?: () => void;
}) {
  return (
    <nav className="flex items-center justify-between px-6 sm:px-10 lg:px-16 py-4 border-b border-surface-light">
      {/* Left: Logo + nav */}
      <div className="flex items-center gap-6">
        <OOLogo size={32} />
        <span className="text-accent text-sm font-medium hidden sm:block">explore</span>
        <a
          href="#grid"
          className="text-muted text-sm hover:text-foreground transition-colors hidden sm:block"
        >
          best landing pages 2026
        </a>
        <a
          href="/one-liners"
          className="text-muted text-sm hover:text-foreground transition-colors hidden sm:block"
        >
          best one-liners 2026
        </a>
        <a
          href="/sections"
          className="text-muted text-sm hover:text-foreground transition-colors hidden sm:block"
        >
          best sections 2026
        </a>
      </div>

      {/* Right: Search + Screenshot */}
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-2 border border-surface-light bg-surface px-3 py-1.5 text-sm">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            placeholder="search by label, tag, section..."
            className="bg-transparent outline-none text-foreground placeholder:text-muted w-48 lg:w-64"
            onChange={(e) => onSearch?.(e.target.value)}
          />
        </div>

        <button
          onClick={onScreenshot}
          className="flex items-center gap-1.5 border border-accent text-accent px-3 py-1.5 text-sm font-medium hover:bg-accent hover:text-background transition-colors"
        >
          <span>+</span>
          <span>screenshot</span>
        </button>
      </div>
    </nav>
  );
}
