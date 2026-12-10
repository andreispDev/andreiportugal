import type { ReactNode } from "react";

// Centered section opener: a big tight headline with an optional line of context.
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
    <div className="mx-auto max-w-2xl text-center" data-reveal>
      <h2
        id={id}
        className="text-[2.25rem] font-semibold leading-[1.02] tracking-[-0.045em] text-balance md:text-[3.25rem]"
      >
        {title}
      </h2>
      {sub && <p className="mx-auto mt-4 max-w-lg text-[1.0625rem] leading-relaxed text-muted text-pretty">{sub}</p>}
      {children && <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  );
}
