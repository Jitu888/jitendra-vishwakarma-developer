"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { CvPreviewButton } from "@/components/cv/CvPreviewButton";

const links = [
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[var(--surface)]/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#"
          className="font-semibold tracking-tight text-white transition hover:text-[var(--accent)]"
        >
          {profile.name.split(" ")[0]}
          <span className="text-zinc-500">.</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-zinc-400 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="transition hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <CvPreviewButton variant="nav" className="hidden sm:inline-flex shrink-0" />
          <a
            href="#contact"
            className="hidden rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/15 transition hover:bg-white/15 md:inline-flex"
          >
            Let&apos;s talk
          </a>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white md:hidden"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? (
              <span className="text-lg leading-none">×</span>
            ) : (
              <span className="flex flex-col gap-1.5">
                <span className="block h-0.5 w-5 bg-current" />
                <span className="block h-0.5 w-5 bg-current" />
                <span className="block h-0.5 w-5 bg-current" />
              </span>
            )}
          </button>
        </div>
      </div>
      {open ? (
        <div className="border-t border-white/10 bg-[var(--surface)] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3 text-sm font-medium text-zinc-300">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-lg py-2 transition hover:text-white"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <CvPreviewButton
                variant="highlight"
                className="w-full justify-center py-3.5"
              />
              <a
                href="#contact"
                className="rounded-full bg-[var(--accent)] py-3 text-center font-semibold text-[#04201a]"
                onClick={() => setOpen(false)}
              >
                Let&apos;s talk
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
