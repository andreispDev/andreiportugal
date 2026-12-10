import { BrandIcon, Icon } from "@/components/icon";
import { Section } from "@/components/section-head";
import { techGroups } from "@/lib/resume";

export function Stack() {
  return (
    <Section id="stack" label="Stack" title="What I build with." sub="Hover a logo to see what it is and where I've used it.">
      <div className="grid-lines" data-reveal data-stagger>
        {techGroups.map((g) => (
          <div key={g.id} className="grid gap-5 p-6 sm:grid-cols-[9rem_1fr] sm:items-center">
            <h3 className="flex items-center gap-2 text-sm font-medium">
              <Icon name={g.icon} className="size-4 text-brand-text" />
              {g.label}
            </h3>
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-5">
              {g.items.map((t) => (
                <li key={t.name} className="stack-item group relative grid place-items-center">
                  <BrandIcon name={t.icon} className="logo-color size-7" />
                  <span className="stack-tip">
                    <span className="font-medium text-fg">{t.name}</span> · {t.note}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
