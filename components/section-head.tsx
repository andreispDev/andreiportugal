import type { ReactNode } from "react";

const H2 = "text-[2.25rem] font-semibold leading-[1.02] tracking-[-0.045em] text-balance md:text-[2.75rem]";

// Left-aligned section opener with an optional action on the right.
export function SectionHead({
  id,
  title,
  sub,
  children,
}: {
  id: string;
  title: ReactNode;
  sub?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
      <div className="max-w-xl">
        <h2 id={id} className={H2}>
          {title}
        </h2>
        {sub && <p className="mt-3 text-[1.0625rem] leading-relaxed text-muted text-pretty">{sub}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-3">{children}</div>}
    </div>
  );
}

// Two-column section: the heading stays pinned while the content scrolls past.
export function Split({
  id,
  labelId,
  index,
  title,
  sub,
  children,
}: {
  id: string;
  labelId: string;
  index: string;
  title: ReactNode;
  sub?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelId} className="container-wide py-20 md:py-28">
      <div className="grid gap-10 lg:grid-cols-[18rem_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start" data-reveal>
          <p className="font-mono text-xs text-brand-text">{index}</p>
          <h2 id={labelId} className={`mt-3 ${H2}`}>
            {title}
          </h2>
          {sub && <p className="mt-3 leading-relaxed text-muted text-pretty">{sub}</p>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
