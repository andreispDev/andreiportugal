import { Icon } from "@/components/icon";
import { Section } from "@/components/section-head";
import { TechChip } from "@/components/tech-chip";
import { Thumb } from "@/components/thumb";
import invDark from "@/assets/projects/inventory-dashboard-dark.webp";
import invLight from "@/assets/projects/inventory-dashboard-light.webp";
import { clientProjects, profile, projects, type Project } from "@/lib/resume";

const ask = (subject: string) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;

function Row({ p }: { p: Project }) {
  return (
    <li className="group">
      {p.id === "inventory" && (
        <Thumb
          alt={`${p.title} dashboard`}
          light={invLight}
          dark={invDark}
          icon="lock-keyhole-minimalistic-bold-duotone"
          note=""
          className="aspect-[2/1]"
        />
      )}
      <div className="grid gap-4 p-6 md:grid-cols-[1fr_1.1fr] md:gap-8">
        <div className="flex flex-col">
          <span className="mb-4 grid size-10 place-items-center rounded-xl border border-line bg-accent-soft">
            <Icon name={p.icon} className="size-5 text-brand-text" />
          </span>
          <p className="text-xs text-subtle">
            {p.role}
            {p.period && ` · ${p.period}`}
          </p>
          <h3 className="mt-1.5 text-lg font-semibold tracking-[-0.025em]">
            {p.title}
          </h3>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
            {p.blurb}
          </p>
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
            {p.tech.slice(0, 5).map((t) => (
              <TechChip key={t} name={t} />
            ))}
          </ul>
          <a
            href={ask(`Walkthrough: ${p.title}`)}
            className="mt-auto flex w-fit items-center gap-1 pt-5 text-sm font-medium hover:text-brand-text"
          >
            Request a walkthrough{" "}
            <Icon name="arrow-right-linear" className="size-3.5" />
          </a>
        </div>
        <ol className="space-y-3 border-line md:border-l md:pl-8">
          {p.highlights.slice(0, 3).map((h, n) => (
            <li
              key={h}
              className="flex gap-3 text-sm leading-relaxed text-muted"
            >
              <span className="font-mono text-xs leading-6 text-subtle">
                0{n + 1}
              </span>
              {h}
            </li>
          ))}
        </ol>
      </div>
    </li>
  );
}

export function Work() {
  return (
    <Section
      id="work"
      label="Work"
      title="Systems I build at work."
      sub="Internal tools used every day by the teams I work with. The code is private, so I walk through them on request."
    >
      <ul className="grid-lines" data-reveal>
        {projects.map((p) => (
          <Row key={p.id} p={p} />
        ))}
      </ul>

      <h3 className="mt-12 text-center text-sm text-subtle" data-reveal>
        Client projects
      </h3>
      <ul className="grid-lines mt-4 sm:grid-cols-3" data-reveal>
        {clientProjects.map((p) => (
          <li key={p.id} className="flex flex-col p-5">
            <span className="grid size-10 place-items-center rounded-xl border border-line bg-accent-soft">
              <Icon name={p.icon} className="size-5 text-brand-text" />
            </span>
            <p className="mt-4 font-semibold tracking-[-0.02em]">{p.title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {p.blurb}
            </p>
            <a
              href={ask(`About: ${p.title}`)}
              className="mt-auto flex w-fit items-center gap-1 pt-4 text-sm font-medium hover:text-brand-text"
            >
              Ask about it{" "}
              <Icon name="arrow-right-linear" className="size-3.5" />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
