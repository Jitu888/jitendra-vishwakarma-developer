import Image from "next/image";
import { assets } from "@/data/portfolio";

/** Executive frame + single portrait pass (no stacked shirt filters — avoids overlay look). */
export function HeroPortrait() {
  return (
    <div className="relative mx-auto w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[360px]">
      <div
        className="pointer-events-none absolute -inset-8 rounded-[2.5rem] bg-gradient-to-b from-slate-500/15 via-zinc-900/30 to-transparent blur-3xl"
        aria-hidden
      />

      <figure className="relative">
        <div className="rounded-[2rem] bg-gradient-to-b from-zinc-500/25 via-zinc-800/40 to-zinc-950 p-[3px] shadow-[0_28px_56px_-18px_rgba(0,0,0,0.85)] ring-1 ring-white/20">
          <div className="overflow-hidden rounded-[1.82rem] bg-[#08080a] ring-1 ring-black/60">
            <div className="relative aspect-[4/5]">
              <Image
                src={assets.profilePhoto.src}
                alt={assets.profilePhoto.alt}
                width={assets.profilePhoto.width}
                height={assets.profilePhoto.height}
                priority
                sizes="(max-width: 1024px) 85vw, 360px"
                className="hero-portrait-img h-full w-full scale-[1.08] object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 z-[1] rounded-[inherit] shadow-[inset_0_0_80px_rgba(0,0,0,0.35)]"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute inset-0 z-[1] rounded-[inherit] bg-gradient-to-t from-black/40 via-transparent to-black/15"
                aria-hidden
              />
            </div>
          </div>
        </div>
      </figure>
    </div>
  );
}
