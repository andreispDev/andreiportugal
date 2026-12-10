import { Icon } from "@/components/icon";
import { SectionHead } from "@/components/section-head";
import { interests } from "@/lib/resume";

export function Interests() {
  return (
    <section id="interests" aria-labelledby="interests-title" className="container-wide py-20 md:py-28">
      <SectionHead id="interests-title" title="Beyond the commits." sub="What I'm curious about, and what I do off the clock." />

      <ul className="bento mx-auto mt-12 max-w-3xl grid-cols-6" data-reveal>
        {interests.curious.map((it) => (
          <li key={it.title} className="col-span-6 p-6 sm:col-span-3 md:p-7">
            <p className="flex items-center gap-2 font-semibold tracking-[-0.02em]">
              <Icon name={it.icon} className="size-4 text-brand-text" />
              {it.title}
            </p>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{it.body}</p>
          </li>
        ))}
        {interests.offline.map((it) => (
          <li key={it.title} className="card col-span-2 flex flex-col items-center gap-3 rounded-none border-0 px-3 py-7 text-center">
            <Icon name={it.icon} className="interest-icon size-8 text-fg" />
            <div>
              <p className="text-sm font-medium">{it.title}</p>
              <p className="mt-0.5 text-xs text-subtle">{it.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
