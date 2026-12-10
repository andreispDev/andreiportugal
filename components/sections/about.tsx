import { Icon } from "@/components/icon";
import { Split } from "@/components/section-head";
import { about } from "@/lib/resume";

export function About() {
  return (
    <Split
      id="about"
      labelId="about-title"
      index="01 / About"
      title="A bit about me."
      sub="Frontend first, then the backend, now DevOps. Each step taught me more about how the whole system fits."
    >
      <ol className="grid gap-4 sm:grid-cols-2">
        {about.map((a, i) => (
          <li
            key={a.title}
            className="pcard p-6"
            data-reveal
            style={{ "--d": i } as React.CSSProperties}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="grid size-11 place-items-center rounded-2xl bg-accent-soft text-brand-text">
                <Icon name={a.icon} className="size-5" />
              </span>
              <span className="rounded-full border border-line px-2.5 py-0.5 text-xs text-subtle">{a.tag}</span>
            </div>
            <h3 className="mt-6 text-lg font-semibold tracking-[-0.02em]">{a.title}</h3>
            <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{a.body}</p>
          </li>
        ))}
      </ol>
    </Split>
  );
}
