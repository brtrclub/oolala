"use client";

import { OOLogo } from "@/components/oo-logo";

const links = [
  { href: "/", label: "best landing pages 2026" },
  { href: "/one-liners", label: "best one-liners 2026" },
  { href: "/sections", label: "best sections 2026" },
];

export function PageNav({ active }: { active: string }) {
  return (
    <nav className="flex items-center justify-between px-6 sm:px-10 lg:px-16 py-4 border-b border-surface-light">
      <div className="flex items-center gap-6">
        <a href="/">
          <OOLogo size={32} />
        </a>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={`text-sm hidden sm:block transition-colors ${
              link.href === active
                ? "text-accent font-medium"
                : "text-muted hover:text-foreground"
            }`}
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
