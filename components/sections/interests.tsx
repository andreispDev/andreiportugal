import { Icon } from "@/components/icon";
import { Split } from "@/components/section-head";
import { interests } from "@/lib/resume";

export function Interests() {
  return (
    <Split id="interests" labelId="interests-title" index="04 / Interests" title="Beyond the commits.">
      <ul className="grid grid-cols-6 gap-4" data-reveal>
        {interests.curious.map((it) => (
          <li key={it.title} className="pcard col-span-6 p-6 sm:col-span-3">
            <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-brand-text">
              <Icon name={it.icon} className="size-5" />
            </span>
            <p className="mt-5 font-semibold tracking-[-0.02em]">{it.title}</p>
            <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{it.body}</p>
          </li>
        ))}
        {interests.offline.map((it) => (
          <li key={it.title} className="card col-span-2 flex flex-col items-center gap-3 rounded-3xl px-3 py-6 text-center">
            <Icon name={it.icon} className="interest-icon size-7 text-fg" />
            <div>
              <p className="text-sm font-medium">{it.title}</p>
              <p className="mt-0.5 text-xs text-subtle">{it.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </Split>
  );
}
