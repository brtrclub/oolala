"use client";

import { type ReactNode } from "react";

export function SelectionFrame({
  children,
  label,
  dimensions,
  className = "",
}: {
  children: ReactNode;
  label?: string;
  dimensions?: string;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      {/* Dashed border */}
      <div className="absolute inset-0 border border-dashed border-muted/40 pointer-events-none" />

      {/* Corner handles */}
      <div className="absolute -top-1 -left-1 w-2.5 h-2.5 bg-foreground pointer-events-none" />
      <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-foreground pointer-events-none" />
      <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 bg-foreground pointer-events-none" />
      <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-foreground pointer-events-none" />

      {/* Mid-edge handles */}
      <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-foreground pointer-events-none" />
      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-foreground pointer-events-none" />
      <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-foreground pointer-events-none" />
      <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-foreground pointer-events-none" />

      {/* Crosshair */}
      <div className="absolute top-4 left-6 pointer-events-none text-muted/50 text-xs select-none">
        +
      </div>

      {/* .png label */}
      {label && (
        <div className="absolute -top-3 right-4 rounded bg-accent px-2 py-0.5 text-[10px] font-mono text-background pointer-events-none">
          {label}
        </div>
      )}

      {/* Dimension marker */}
      {dimensions && (
        <div className="absolute -bottom-5 left-0 text-[10px] font-mono text-muted/60 pointer-events-none">
          {dimensions}
        </div>
      )}

      {children}
    </div>
  );
}
