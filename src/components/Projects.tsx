import { projects } from "@/data/portfolio";

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="scroll-mt-24 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Selected projects
            </h2>
            <p className="mt-4 text-zinc-400">
              Ten engagements spanning India&apos;s largest news brands, health-tech ad-tech, and
              AI-native product teams — plus additional platform and delivery work.
            </p>
          </div>
          <p className="text-sm text-zinc-500">
            <span className="font-medium text-zinc-400">{projects.length}</span> projects
            listed
          </p>
        </div>

        <div className="mt-12 space-y-6">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Featured
          </h3>
          <div className="grid gap-6 md:grid-cols-2">
            {featured.map((project) => (
              <article
                key={project.id}
                className="group relative overflow-hidden rounded-2xl border border-[var(--accent)]/25 bg-gradient-to-br from-white/[0.07] to-transparent p-6 transition hover:border-[var(--accent)]/50"
              >
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[var(--accent)]/10 blur-2xl transition group-hover:bg-[var(--accent)]/20" />
                {project.highlight ? (
                  <span className="relative inline-flex rounded-full bg-[var(--accent)]/15 px-2.5 py-0.5 text-xs font-medium text-[var(--accent-bright)] ring-1 ring-[var(--accent)]/30">
                    {project.highlight}
                  </span>
                ) : null}
                <h4 className="relative mt-4 text-xl font-semibold text-white">
                  {project.title}
                </h4>
                <p className="relative mt-1 text-sm text-zinc-500">{project.org}</p>
                <p className="relative mt-4 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>
                <ul className="relative mt-5 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-md bg-white/5 px-2 py-0.5 text-xs font-medium text-zinc-300 ring-1 ring-white/10"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            More experience
          </h3>
          <ul className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
            {rest.map((project) => (
              <li
                key={project.id}
                className="flex flex-col gap-2 px-5 py-5 transition hover:bg-white/[0.03] sm:flex-row sm:items-center sm:justify-between sm:gap-8"
              >
                <div>
                  <p className="font-medium text-white">{project.title}</p>
                  <p className="text-sm text-zinc-500">{project.org}</p>
                </div>
                <p className="max-w-xl text-sm text-zinc-400">{project.description}</p>
                <div className="flex flex-wrap gap-1.5 sm:justify-end">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-md bg-zinc-800/80 px-2 py-0.5 text-xs text-zinc-400"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
