import { profile } from "@/data/portfolio";
import { CvPreviewButton } from "@/components/cv/CvPreviewButton";
import { HeroPortrait } from "@/components/HeroPortrait";

export function Hero() {
  return (
    <section
      id="work"
      className="relative overflow-hidden border-b border-white/5 px-4 pb-24 pt-32 sm:px-6 sm:pt-36"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[var(--glow-1)] blur-[100px] opacity-40" />
      <div className="pointer-events-none absolute -right-32 top-40 h-80 w-80 rounded-full bg-[var(--glow-2)] blur-[90px] opacity-35" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12 lg:gap-y-14">
          <div className="space-y-6 lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-widest text-zinc-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
              Available for opportunities
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl">
              {profile.name}
              <span className="mt-2 block bg-gradient-to-r from-[var(--accent)] via-cyan-300 to-violet-400 bg-clip-text text-transparent">
                {profile.role}
              </span>
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-zinc-400">
              {profile.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <CvPreviewButton variant="highlight" />
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:border-white/25 hover:bg-white/10"
              >
                View highlighted work
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:border-white/25 hover:bg-white/10"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end lg:pt-2">
            <HeroPortrait />
          </div>

          <dl className="order-3 grid gap-6 border-t border-white/10 pt-10 sm:grid-cols-3 lg:col-span-12">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                Focus
              </dt>
              <dd className="mt-1 text-sm font-medium text-zinc-200">
                Editorial & product web
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                Stack
              </dt>
              <dd className="mt-1 text-sm font-medium text-zinc-200">
                React · Next · Angular · Node
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                Region
              </dt>
              <dd className="mt-1 text-sm font-medium text-zinc-200">
                {profile.location}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
