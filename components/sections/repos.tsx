import { BrandIcon, Icon } from "@/components/icon";
import { Section } from "@/components/section-head";
import { Thumb } from "@/components/thumb";
import brainbox from "@/assets/projects/brainbox.webp";
import casacrumb from "@/assets/projects/casacrumb.webp";
import mintflow from "@/assets/projects/mintflow.webp";
import type { StaticImageData } from "next/image";
import type { SolarIconName } from "@/lib/icons.generated";
import { TechChip } from "@/components/tech-chip";
import { profile, repos } from "@/lib/resume";

const SHOTS: Record<string, StaticImageData> = {
  casacrumb,
  mintflow,
  brainbox,
};
const NO_SHOT: Record<string, { icon: SolarIconName; note: string }> = {
  kahel: { icon: "monitor-bold-duotone", note: "Android app, no web preview" },
  store: {
    icon: "cart-large-2-bold-duotone",
    note: "In progress, preview soon",
  },
  monorepo: {
    icon: "layers-minimalistic-bold-duotone",
    note: "Starter kit, see the code",
  },
};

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
            <Thumb
              alt={`${r.name} home page`}
              light={SHOTS[r.id]}
              icon={NO_SHOT[r.id]?.icon ?? "code-square-bold-duotone"}
              note={NO_SHOT[r.id]?.note ?? "See the code on GitHub"}
            />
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
