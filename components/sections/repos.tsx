import { BrandIcon, Icon } from "@/components/icon";
import { ProjectArt } from "@/components/project-art";
import { Section } from "@/components/section-head";
import { TechChip } from "@/components/tech-chip";
import { profile, repos } from "@/lib/resume";

const LANG = { TypeScript: "#3178c6", JavaScript: "#d4b830" } as const;

export function Repos() {
  return (
    <Section
      id="projects"
      label="Projects"
      title="Things I've built on my own."
      sub="Public on GitHub. Open the live ones, or read the code."
      action={
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost"
        >
          <BrandIcon name="github" className="size-4 text-fg!" /> All
          repositories
        </a>
      }
    >
      <ul className="grid-lines sm:grid-cols-2" data-reveal>
        {repos.map((r) => (
          <li key={r.id} className="group flex flex-col">
            <ProjectArt id={r.id} />
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold tracking-[-0.025em]">
                  {r.name}
                </h3>
                {r.live && (
                  <span className="flex flex-none items-center gap-1.5 text-xs text-muted">
                    <span className="dot" /> Live
                  </span>
                )}
              </div>
              <p className="mt-1 flex items-center gap-2 text-xs text-subtle">
                <span
                  className="size-2 rounded-full"
                  style={{ background: LANG[r.language] }}
                  aria-hidden="true"
                />
                {r.language} · {r.kind.replace(" · live", "")}
              </p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                {r.blurb}
              </p>
              <ul
                className="mt-4 flex flex-wrap gap-1.5"
                aria-label="Technologies"
              >
                {r.tech.map((t) => (
                  <TechChip key={t} name={t} />
                ))}
              </ul>
              <div className="mt-auto flex items-center gap-4 pt-6 text-sm font-medium">
                {r.live && (
                  <a
                    href={r.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 hover:text-brand-text"
                  >
                    Visit site{" "}
                    <Icon name="arrow-right-up-linear" className="size-3.5" />
                  </a>
                )}
                <a
                  href={`https://github.com/${r.repo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-muted hover:text-fg"
                  aria-label={`${r.name} source code on GitHub`}
                >
                  Code{" "}
                  <Icon name="arrow-right-up-linear" className="size-3.5" />
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
