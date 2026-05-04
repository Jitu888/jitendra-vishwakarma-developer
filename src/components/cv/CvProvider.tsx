"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useState,
} from "react";
import { cv } from "@/data/portfolio";

type CvContextValue = {
  openPreview: () => void;
  closePreview: () => void;
  isOpen: boolean;
};

const CvContext = createContext<CvContextValue | null>(null);

export function useCv() {
  const ctx = useContext(CvContext);
  if (!ctx) throw new Error("useCv must be used within CvProvider");
  return ctx;
}

export function CvProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const titleId = useId();

  const openPreview = useCallback(() => setIsOpen(true), []);
  const closePreview = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePreview();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, closePreview]);

  return (
    <CvContext.Provider value={{ openPreview, closePreview, isOpen }}>
      {children}
      {isOpen ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            aria-label="Close preview"
            onClick={closePreview}
          />
          <div className="relative flex h-[min(90vh,880px)] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[var(--surface)] shadow-2xl shadow-black/50">
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
              <div>
                <h2 id={titleId} className="text-sm font-semibold text-white sm:text-base">
                  Resume preview
                </h2>
                <p className="text-xs text-zinc-500">Review below, then download the PDF.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={cv.publicPath}
                  download={cv.downloadFilename}
                  className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[#04201a] transition hover:brightness-110 sm:text-sm"
                >
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={closePreview}
                  className="inline-flex h-9 min-w-9 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition hover:bg-white/10 hover:text-white"
                  aria-label="Close"
                >
                  ×
                </button>
              </div>
            </div>
            <div className="relative min-h-0 flex-1 bg-zinc-950">
              <iframe
                title="CV PDF preview"
                src={`${cv.publicPath}#toolbar=1`}
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      ) : null}
    </CvContext.Provider>
  );
}
