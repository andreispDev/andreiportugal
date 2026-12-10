import { Icon } from "@/components/icon";
import { SectionHead } from "@/components/section-head";
import { about } from "@/lib/resume";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="container-wide py-20 md:py-28">
      <SectionHead
        id="about-title"
        title="A bit about me."
        sub="Frontend first, then the backend, now DevOps. Each step taught me a little more about how the whole system fits."
      />

      <ol className="bento mt-12 sm:grid-cols-2" data-reveal>
        {about.map((a) => (
          <li key={a.title} className="flex flex-col p-6 md:p-8">
            <div className="flex items-center justify-between gap-4">
              <span className="grid size-10 place-items-center rounded-xl border border-line bg-surface-2 text-brand-text">
                <Icon name={a.icon} className="size-5" />
              </span>
              <span className="text-xs text-subtle">{a.tag}</span>
            </div>
            <h3 className="mt-6 text-lg font-semibold tracking-[-0.02em]">{a.title}</h3>
            <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{a.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
