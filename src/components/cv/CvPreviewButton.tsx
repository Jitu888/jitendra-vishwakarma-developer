"use client";

import { useCv } from "./CvProvider";

type Variant = "highlight" | "primary" | "secondary" | "ghost" | "nav";

const styles: Record<Variant, string> = {
  highlight:
    "relative overflow-hidden rounded-full border-2 border-[var(--accent)] bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#04201a] shadow-[0_0_32px_-6px_var(--accent),0_0_0_1px_rgba(45,212,191,0.35)] transition before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:bg-gradient-to-b before:from-white/25 before:to-transparent before:opacity-90 hover:brightness-110 hover:shadow-[0_0_48px_-4px_var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]",
  primary:
    "rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition hover:border-white/25 hover:bg-white/10",
  secondary:
    "rounded-full bg-white/10 px-5 py-2 text-sm font-medium text-white ring-1 ring-white/15 transition hover:bg-white/15",
  ghost: "text-sm font-medium text-[var(--accent)] underline-offset-4 hover:underline",
  nav: "rounded-full border-2 border-[var(--accent)] bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[#04201a] shadow-[0_0_24px_-8px_var(--accent)] transition hover:brightness-110",
};

export function CvPreviewButton({
  variant = "highlight",
  className = "",
}: {
  variant?: Variant;
  className?: string;
}) {
  const { openPreview } = useCv();
  return (
    <button
      type="button"
      onClick={openPreview}
      className={`${styles[variant]} ${className}`}
    >
      <span className="relative z-10">Preview CV</span>
    </button>
  );
}
