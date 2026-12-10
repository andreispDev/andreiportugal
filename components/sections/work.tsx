import Image from "next/image";
import { Icon } from "@/components/icon";
import { SectionHead } from "@/components/section-head";
import { clientProjects, profile, projects, type Project } from "@/lib/resume";
import dashDark from "@/assets/projects/inventory-dashboard-dark.webp";
import dashLight from "@/assets/projects/inventory-dashboard-light.webp";

const walkthrough = (p: Project) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(`Walkthrough: ${p.title}`)}`;

function Tech({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {items.slice(0, 6).map((t) => (
        <li key={t} className="chip">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Head({ p, big = false }: { p: Project; big?: boolean }) {
  return (
    <>
      <p className="flex items-center gap-2 text-xs text-subtle">
        <Icon name={p.icon} className="size-4 text-brand-text" />
        {p.role}
        {p.period && ` · ${p.period}`}
      </p>
      <h3
        id={`w-${p.id}`}
        className={`mt-3 font-semibold tracking-[-0.04em] ${big ? "text-[1.75rem] leading-tight" : "text-xl"}`}
      >
        {p.title}
      </h3>
      <p className="mt-2 leading-relaxed text-muted">{p.blurb}</p>
    </>
  );
}

export function Work() {
  const [main, ...others] = projects;

  return (
    <section id="work" aria-labelledby="work-title" className="container-wide py-20 md:py-28">
      <SectionHead
        id="work-title"
        title="Systems I build at work."
        sub="Internal tools for the Philippine Navy. The code is private, so I walk through them on request."
      />

      <div className="mt-12 grid gap-4 lg:grid-cols-2">
        {/* Flagship: screenshot + highlights */}
        <article className="pcard lg:col-span-2 lg:flex-row" aria-labelledby={`w-${main.id}`} data-reveal>
          <div className="pmedia pmedia-light flex items-center p-5 sm:p-8 lg:m-1.5 lg:w-[55%]">
            <div className="window w-full">
              <div className="window-bar">
                <i />
                <i />
                <i />
                <span className="ml-2 font-mono">inventory · dashboard</span>
              </div>
              <Image
                src={dashLight}
                alt="Inventory dashboard, light theme"
                sizes="(min-width: 1024px) 36rem, 90vw"
                placeholder="blur"
                className="block h-auto w-full dark:hidden"
              />
              <Image
                src={dashDark}
                alt="Inventory dashboard, dark theme"
                sizes="(min-width: 1024px) 36rem, 90vw"
                placeholder="blur"
                className="hidden h-auto w-full dark:block"
              />
            </div>
          </div>
          <div className="flex flex-1 flex-col p-6 sm:p-8">
            <Head p={main} big />
            <ul className="mt-5 space-y-2">
              {main.highlights.slice(0, 3).map((h) => (
                <li key={h} className="flex gap-2.5 text-[0.9375rem] leading-snug text-muted">
                  <Icon name="check-read-linear" className="mt-0.5 size-4 flex-none text-brand-text" />
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Tech items={main.tech} />
            </div>
            <div className="mt-auto pt-7">
              <a href={walkthrough(main)} className="btn btn-ghost">
                Request a walkthrough <Icon name="arrow-right-linear" className="size-3.5" />
              </a>
            </div>
          </div>
        </article>

        {others.map((p, i) => (
          <article
            key={p.id}
            className="pcard p-6 sm:p-8"
            aria-labelledby={`w-${p.id}`}
            data-reveal
            style={{ "--d": i } as React.CSSProperties}
          >
            <Head p={p} />
            <ol className="mt-5 divide-y divide-line border-y border-line">
              {p.highlights.slice(0, 3).map((h, n) => (
                <li key={h} className="flex gap-3 py-3 text-sm leading-snug text-muted">
                  <span className="font-mono text-xs text-brand-text">0{n + 1}</span>
                  {h}
                </li>
              ))}
            </ol>
            <div className="mt-5">
              <Tech items={p.tech} />
            </div>
            <div className="mt-auto pt-6">
              <a href={walkthrough(p)} className="btn btn-ghost">
                Request a walkthrough <Icon name="arrow-right-linear" className="size-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3" data-reveal>
        {clientProjects.map((p) => (
          <a
            key={p.id}
            href={`mailto:${profile.email}?subject=${encodeURIComponent(`About: ${p.title}`)}`}
            className="pcard group flex-row items-start gap-4 p-5"
          >
            <span className="grid size-10 flex-none place-items-center rounded-xl bg-accent-soft text-brand-text">
              <Icon name={p.icon} className="size-5" />
            </span>
            <span>
              <span className="flex items-center gap-1 text-xs text-subtle">Client project</span>
              <span className="mt-1 block font-semibold tracking-[-0.02em]">{p.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">{p.blurb}</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
