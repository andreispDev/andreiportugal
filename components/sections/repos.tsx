import type { StaticImageData } from "next/image";
import brainbox from "@/assets/projects/brainbox.webp";
import casacrumb from "@/assets/projects/casacrumb.webp";
import kahel from "@/assets/projects/kahel.webp";
import mintflow from "@/assets/projects/mintflow.webp";
import { BrandIcon, Icon } from "@/components/icon";
import { Section } from "@/components/section-head";
import { TechChip } from "@/components/tech-chip";
import { Thumb } from "@/components/thumb";
import type { SolarIconName } from "@/lib/icons.generated";
import { profile, repos, type Repo } from "@/lib/resume";

const SHOTS: Record<string, StaticImageData> = { kahel, casacrumb, mintflow, brainbox };
const NO_SHOT: Record<string, { icon: SolarIconName; note: string }> = {
  store: { icon: "cart-large-2-bold-duotone", note: "In progress, preview soon" },
  monorepo: { icon: "layers-minimalistic-bold-duotone", note: "Starter kit, see the code" },
};

const LANG = { TypeScript: "#3178c6", JavaScript: "#d4b830" } as const;

const featured = repos.filter((r) => r.featured);
const others = repos.filter((r) => !r.featured);

function Meta({ r }: { r: Repo }) {
  return (
    <p className="mt-1 flex items-center gap-2 text-xs text-subtle">
      <span className="size-2 rounded-full" style={{ background: LANG[r.language] }} aria-hidden="true" />
      {r.language} · {r.kind.replace(" · live", "")}
    </p>
  );
}

function Links({ r, primary = false }: { r: Repo; primary?: boolean }) {
  return (
    <div className="flex items-center gap-4 text-sm font-medium">
      {r.live && (
        <a
          href={r.live}
          target="_blank"
          rel="noopener noreferrer"
          className={primary ? "btn btn-primary h-9 px-4" : "flex items-center gap-1 hover:text-brand-text"}
        >
          Visit site <Icon name="arrow-right-up-linear" className="size-3.5" />
        </a>
      )}
      <a
        href={`https://github.com/${r.repo}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1 text-muted hover:text-fg"
        aria-label={`${r.name} source code on GitHub`}
      >
        Code <Icon name="arrow-right-up-linear" className="size-3.5" />
      </a>
    </div>
  );
}

function Tech({ r }: { r: Repo }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {r.tech.map((t) => (
        <TechChip key={t} name={t} />
      ))}
    </ul>
  );
}

const thumb = (r: Repo, className: string) => (
  <Thumb
    alt={`${r.name} home page`}
    light={SHOTS[r.id]}
    icon={NO_SHOT[r.id]?.icon ?? "code-square-bold-duotone"}
    note={NO_SHOT[r.id]?.note ?? "See the code on GitHub"}
    containOn={r.id === "kahel" ? "#120d0a" : undefined}
    className={className}
  />
);

// The featured project: a large screenshot, then its story and highlights side by side.
function Showcase({ r }: { r: Repo }) {
  return (
    <article className="card group overflow-hidden" data-reveal>
      {thumb(r, "aspect-[16/9]")}
      <div className="grid gap-6 p-6 md:grid-cols-[1.1fr_1fr] md:gap-10 md:p-8">
        <div>
          <span className="mark w-fit text-xs font-medium">Featured</span>
          <div className="mt-3 flex items-center gap-3">
            <h3 className="text-2xl font-semibold tracking-[-0.03em]">{r.name}</h3>
            {r.live && (
              <span className="flex items-center gap-1.5 text-xs text-muted">
                <span className="dot" /> Live
              </span>
            )}
          </div>
          <Meta r={r} />
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{r.blurb}</p>
          <div className="mt-5">
            <Tech r={r} />
          </div>
          <div className="mt-6">
            <Links r={r} primary />
          </div>
        </div>
        <ul className="space-y-3 border-line md:border-l md:pl-10">
          {r.points.map((pt) => (
            <li key={pt} className="flex gap-2.5 text-sm leading-relaxed text-muted">
              <Icon name="check-read-linear" className="mt-0.5 size-4 flex-none text-brand-text" />
              {pt}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

// Every other project: one row each, screenshot beside the details.
function Row({ r }: { r: Repo }) {
  return (
    <li className="group grid sm:grid-cols-[15rem_1fr]">
      <div className="p-4 pb-0 sm:py-5 sm:pl-5 sm:pr-0">
        {thumb(r, "aspect-[16/10] rounded-lg border")}
      </div>
      <div className="flex flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-[-0.025em]">{r.name}</h3>
          {r.live && (
            <span className="flex flex-none items-center gap-1.5 text-xs text-muted">
              <span className="dot" /> Live
            </span>
          )}
        </div>
        <Meta r={r} />
        <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">{r.blurb}</p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-6 gap-y-4 pt-4">
          <Tech r={r} />
          <Links r={r} />
        </div>
      </div>
    </li>
  );
}

export function Repos() {
  return (
    <Section
      id="projects"
      label="Projects"
      title="Things I've built on my own."
      sub="Public on GitHub. Open the live ones, or read the code."
      action={
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
          <BrandIcon name="github" className="size-4 text-fg!" /> All repositories
        </a>
      }
    >
      <div className="space-y-4">
        {featured.map((r) => (
          <Showcase key={r.id} r={r} />
        ))}
        <ul className="grid-lines" data-reveal>
          {others.map((r) => (
            <Row key={r.id} r={r} />
          ))}
        </ul>
      </div>
    </Section>
  );
}
