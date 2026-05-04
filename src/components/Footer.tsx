import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-zinc-500 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js & Tailwind CSS.
        </p>
        <div className="flex gap-6">
          <a
            href={profile.social.linkedin}
            className="transition hover:text-zinc-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href="#skills" className="transition hover:text-zinc-300">
            Skills
          </a>
          <a href="#projects" className="transition hover:text-zinc-300">
            Projects
          </a>
        </div>
      </div>
    </footer>
  );
}
