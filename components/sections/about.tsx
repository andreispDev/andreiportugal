import { Icon } from "@/components/icon";
import { Section } from "@/components/section-head";
import { about } from "@/lib/resume";

export function About() {
  return (
    <Section
      id="about"
      label="About"
      title="A bit about me."
      sub="Frontend first, then the backend, now DevOps. Each step taught me more about how the whole system fits."
    >
      <ol className="grid-lines sm:grid-cols-2" data-reveal data-stagger>
        {about.map((a) => (
          <li key={a.title} className="p-6">
            <div className="flex items-center justify-between gap-4">
              <Icon name={a.icon} className="size-5 text-brand-text" />
              <span className="text-xs text-subtle">{a.tag}</span>
            </div>
            <h3 className="mt-5 font-semibold tracking-[-0.02em]">{a.title}</h3>
            <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{a.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
