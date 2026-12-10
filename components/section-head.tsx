import type { ReactNode } from "react";
import { Words } from "@/components/words";

// Every section opens the same way: a small label, a centered title, one line of context.
export function Section({
  id,
  label,
  title,
  sub,
  action,
  children,
}: {
  id: string;
  label: string;
  title: ReactNode;
  sub?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}) {
  const titleId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className="container-x py-20 md:py-24">
      <div className="mx-auto max-w-xl text-center" data-reveal>
        <span className="kicker">{label}</span>
        <h2
          id={titleId}
          className="mt-5 text-[2rem] font-semibold leading-[1.08] tracking-[-0.04em] text-balance md:text-[2.5rem]"
        >
          {typeof title === "string" ? <Words text={title} /> : title}
        </h2>
        {sub && <p className="mt-3 leading-relaxed text-muted text-pretty">{sub}</p>}
        {action && <div className="mt-6 flex justify-center">{action}</div>}
      </div>
      <div className="mt-10">{children}</div>
    </section>
  );
}
