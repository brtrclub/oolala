import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "best sections 2026",
  description:
    "Curated collection of the best website sections in 2026. Unique design patterns and value-driven layouts.",
};

export default function SectionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
