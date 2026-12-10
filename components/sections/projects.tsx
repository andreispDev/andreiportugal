import Image from "next/image";
import { Icon } from "@/components/icon";
import { SectionHead } from "@/components/section-head";
import { clientProjects, profile, projects, type Project } from "@/lib/resume";
import dashDark from "@/assets/projects/inventory-dashboard-dark.webp";
import dashLight from "@/assets/projects/inventory-dashboard-light.webp";

const SIZES = "(min-width: 768px) 28rem, 90vw";

function ProjectLink({ project }: { project: Project }) {
  return project.url ? (
    <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
      View project <Icon name="arrow-right-up-linear" className="size-3.5" />
    </a>
  ) : (
    <a
      href={`mailto:${profile.email}?subject=${encodeURIComponent(`Walkthrough: ${project.title}`)}`}
      className="btn btn-ghost"
    >
      Request a walkthrough <Icon name="arrow-right-linear" className="size-3.5" />
    </a>
  );
}

// The visual half of a feature row: a screenshot when there is one, otherwise
// a small window listing what the system does.
function Visual({ project }: { project: Project }) {
  if (project.id === "inventory") {
    return (
      <div className="window w-[min(100%,30rem)]">
        <div className="flex items-center gap-2 border-b border-line px-3 py-2">
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-accent" />
          <span className="ml-1 text-xs text-subtle">Inventory · Dashboard</span>
        </div>
        <div className="aspect-[16/10] overflow-hidden">
          <Image
            src={dashLight}
            alt="Inventory dashboard, light theme"
            sizes={SIZES}
            placeholder="blur"
            className="block size-full object-cover object-left-top dark:hidden"
          />
          <Image
            src={dashDark}
            alt="Inventory dashboard, dark theme"
            sizes={SIZES}
            placeholder="blur"
            className="hidden size-full object-cover object-left-top dark:block"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="window">
      <div className="flex items-center justify-between border-b border-line px-4 py-3 text-sm">
        <span className="flex items-center gap-2 font-medium">
          <Icon name={project.icon} className="size-4 text-brand-text" />
          What it does
        </span>
        <span className="text-xs text-subtle">{project.org}</span>
      </div>
      <ul className="divide-y divide-line">
        {project.highlights.slice(0, 3).map((h, i) => (
          <li key={h} className="flex gap-3 px-4 py-3 text-[0.8125rem] leading-snug text-muted">
            <span className="font-mono text-xs text-brand-text">0{i + 1}</span>
            {h}
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2.5 text-xs">
        <span className="font-medium text-fg">{project.role}</span>
        <span className="text-brand-text">{project.period}</span>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="container-wide py-20 md:py-28">
      <SectionHead
        id="projects-title"
        title="Things I've built."
        sub="Systems built at work, plus projects for clients on the side."
      />

      <div className="mt-12 space-y-5">
        {projects.map((p, i) => {
          const flip = i % 2 === 1;
          return (
            <article
              key={p.id}
              className="feature md:grid-cols-2"
              aria-labelledby={`p-${p.id}`}
              data-reveal
            >
              <div className={`panel ${flip ? "panel-ember md:order-last" : "panel-peach"} p-6 md:p-10`}>
                <Visual project={p} />
              </div>
              <div className="flex flex-col justify-center p-6 md:p-12">
                <p className="text-sm text-subtle">
                  {p.role}
                  {p.period && ` · ${p.period}`}
                </p>
                <h3 id={`p-${p.id}`} className="mt-2 text-[1.75rem] font-semibold leading-tight tracking-[-0.04em]">
                  {p.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{p.blurb}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                  {p.tech.slice(0, 6).map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <ProjectLink project={p} />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <h3 className="mt-16 text-center text-sm text-subtle" data-reveal>
        Client projects
      </h3>
      <ul className="bento mt-4 md:grid-cols-3" data-reveal>
        {clientProjects.map((p) => (
          <li key={p.id} className="flex flex-col p-6">
            <span className="grid size-10 place-items-center rounded-xl border border-line bg-surface-2 text-brand-text">
              <Icon name={p.icon} className="size-5" />
            </span>
            <h4 className="mt-5 font-semibold tracking-[-0.02em]">{p.title}</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.blurb}</p>
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent(`About: ${p.title}`)}`}
              className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-medium text-brand-text hover:underline hover:underline-offset-4"
            >
              Ask about it <Icon name="arrow-right-linear" className="size-3.5" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
