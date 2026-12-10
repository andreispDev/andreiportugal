import { Icon } from "@/components/icon";
import { Section } from "@/components/section-head";
import { interests } from "@/lib/resume";

export function Interests() {
  return (
    <Section id="interests" label="Interests" title="Beyond the commits.">
      <ul className="grid-lines grid-cols-6" data-reveal data-stagger>
        {interests.curious.map((it) => (
          <li key={it.title} className="col-span-6 p-6 sm:col-span-3">
            <p className="flex items-center gap-2 font-semibold tracking-[-0.02em]">
              <Icon name={it.icon} className="size-4 text-brand-text" />
              {it.title}
            </p>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{it.body}</p>
          </li>
        ))}
        {interests.offline.map((it) => (
          <li key={it.title} className="col-span-2 flex flex-col items-center gap-2 px-3 py-6 text-center">
            <Icon name={it.icon} className="size-6 text-muted" />
            <p className="text-sm font-medium">{it.title}</p>
            <p className="text-xs text-subtle">{it.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
