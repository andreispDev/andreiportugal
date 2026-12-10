import { getTotalContributions } from "@/lib/github";
import { profile } from "@/lib/resume";

// Three headline numbers right under the hero. Numbers count up when they scroll in.
export async function Stats() {
  const contributions = await getTotalContributions();
  const stats = [
    { value: profile.yearsExperience, suffix: "+", label: "Years of experience" },
    contributions
      ? { value: contributions, suffix: "", label: "Contributions on GitHub" }
      : { value: 500, suffix: "+", label: "Contributions on GitHub" },
    { value: 10, suffix: "+", label: "Projects built" },
  ];

  return (
    <section aria-label="At a glance" className="container-x -mt-2 pb-8">
      <dl className="grid-lines grid-cols-3" data-reveal data-stagger>
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse items-center justify-end px-3 py-6 text-center sm:py-8">
            <dt className="mt-2 text-xs leading-snug text-muted sm:text-sm">{s.label}</dt>
            <dd className="text-[1.875rem] font-semibold leading-none tracking-[-0.04em] tabular-nums sm:text-[2.5rem]">
              <span data-count={s.value}>{s.value.toLocaleString("en-US")}</span>
              {s.suffix && <span className="text-brand-text">{s.suffix}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
