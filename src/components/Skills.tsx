import { skillGroups } from "@/data/portfolio";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-b border-white/5 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Skills & tooling
          </h2>
          <p className="mt-4 text-zinc-400">
            Frontend frameworks, backend services with MongoDB, and AI-assisted workflows I use
            daily to ship faster without sacrificing quality.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
            >
              <h3 className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
                {group.title}
              </h3>
              <ul className="mt-6 space-y-5">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <p className="font-medium text-white">{item.name}</p>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-500">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
