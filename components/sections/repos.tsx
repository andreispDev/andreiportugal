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

// Featured first, then the rest. A wide card puts its screenshot beside the text;
// the last card goes wide too when the grid would otherwise leave a hole.
const ordered = [...repos.filter((r) => r.featured), ...repos.filter((r) => !r.featured)];
const rest = ordered.filter((r) => !r.featured).length;

function Card({ r, wide }: { r: Repo; wide: boolean }) {
  return (
    <li className={`group flex flex-col ${wide ? "sm:col-span-2 sm:grid sm:grid-cols-[1.1fr_1fr]" : ""}`}>
      <Thumb
        alt={`${r.name} home page`}
        light={SHOTS[r.id]}
        icon={NO_SHOT[r.id]?.icon ?? "code-square-bold-duotone"}
        note={NO_SHOT[r.id]?.note ?? "See the code on GitHub"}
        containOn={r.id === "kahel" ? "#120d0a" : undefined}
        className={
          wide
            ? "aspect-[16/9] sm:aspect-auto sm:h-full sm:min-h-[18rem] sm:border-b-0 sm:border-r"
            : "aspect-[16/10]"
        }
      />
      <div className="flex flex-1 flex-col p-6">
        {r.featured && (
          <span className="mark mb-3 w-fit rounded-md px-2 py-0.5 text-xs font-medium">Featured</span>
        )}
        <div className="flex items-center justify-between gap-3">
          <h3 className={`font-semibold tracking-[-0.025em] ${r.featured ? "text-2xl" : "text-lg"}`}>{r.name}</h3>
          {r.live && (
            <span className="flex flex-none items-center gap-1.5 text-xs text-muted">
              <span className="dot" /> Live
            </span>
          )}
        </div>
        <p className="mt-1 flex items-center gap-2 text-xs text-subtle">
          <span className="size-2 rounded-full" style={{ background: LANG[r.language] }} aria-hidden="true" />
          {r.language} · {r.kind.replace(" · live", "")}
        </p>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{r.blurb}</p>
        {r.featured && r.points.length > 0 && (
          <ul className="mt-4 space-y-2">
            {r.points.map((pt) => (
              <li key={pt} className="flex gap-2 text-sm leading-relaxed text-muted">
                <Icon name="check-read-linear" className="mt-0.5 size-4 flex-none text-brand-text" />
                {pt}
              </li>
            ))}
          </ul>
        )}
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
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
              className={r.featured ? "btn btn-primary h-9 px-4" : "flex items-center gap-1 hover:text-brand-text"}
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
      <ul className="grid-lines sm:grid-cols-2" data-reveal>
        {ordered.map((r, i) => (
          <Card key={r.id} r={r} wide={!!r.featured || (rest % 2 === 1 && i === ordered.length - 1)} />
        ))}
      </ul>
    </Section>
  );
}
