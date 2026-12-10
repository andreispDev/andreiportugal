import { BrandIcon, Icon } from "@/components/icon";
import { SectionHead } from "@/components/section-head";
import { techGroups } from "@/lib/resume";

export function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="container-wide py-20 md:py-28">
      <SectionHead id="stack-title" title="What I build with." sub="Hover a logo to see what it is and where I've used it." />

      <div className="bento mt-12" data-reveal>
        {techGroups.map((g) => (
          <div key={g.id} className="grid gap-5 p-6 md:grid-cols-[11rem_1fr] md:items-center md:gap-8 md:px-8 md:py-7">
            <h3 className="flex items-center gap-2 text-[0.9375rem] font-medium">
              <Icon name={g.icon} className="size-4 text-brand-text" />
              {g.label}
            </h3>
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-6 md:gap-x-10">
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
    </section>
  );
}
