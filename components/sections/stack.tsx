import { BrandIcon, Icon } from "@/components/icon";
import { Split } from "@/components/section-head";
import { techGroups } from "@/lib/resume";

export function Stack() {
  return (
    <Split
      id="stack"
      labelId="stack-title"
      index="03 / Stack"
      title="What I build with."
      sub="Hover a logo to see what it is and where I've used it."
    >
      <div className="bento" data-reveal>
        {techGroups.map((g) => (
          <div key={g.id} className="flex flex-col gap-5 p-6 md:px-7">
            <h3 className="flex items-center gap-2 text-sm font-medium text-muted">
              <Icon name={g.icon} className="size-4 text-brand-text" />
              {g.label}
            </h3>
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-6">
              {g.items.map((t) => (
                <li key={t.name} className="stack-item group relative grid place-items-center">
                  <BrandIcon name={t.icon} className="size-8 md:size-9" />
                  <span className="stack-tip">
                    <span className="font-medium text-fg">{t.name}</span> · {t.note}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Split>
  );
}
