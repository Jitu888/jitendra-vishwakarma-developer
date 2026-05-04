import { profile } from "@/data/portfolio";
import { CvPreviewButton } from "@/components/cv/CvPreviewButton";

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-white/5 bg-gradient-to-b from-transparent to-black/40 px-4 py-24 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 sm:p-12">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Let&apos;s build something solid
              </h2>
              <p className="mt-4 text-zinc-400">
                Open to senior frontend / full-stack roles, consulting, or collaborations on
                high-scale web and AI-assisted delivery.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <CvPreviewButton
                variant="highlight"
                className="inline-flex w-full justify-center px-8 py-3.5 sm:w-auto"
              />
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 py-3.5 text-sm font-medium text-white transition hover:border-white/25 hover:bg-white/10"
              >
                Email {profile.name.split(" ")[0]}
              </a>
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-8 py-3.5 text-sm font-medium text-white transition hover:bg-white/10"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
