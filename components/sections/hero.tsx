import Image from "next/image";
import { CopyEmail } from "@/components/copy-email";
import { Icon } from "@/components/icon";
import portrait from "@/assets/portrait.webp";
import { profile } from "@/lib/resume";

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

const FACTS = [
  { value: `${profile.yearsExperience}+`, label: "years building production systems" },
  { value: "6", label: "featured projects on GitHub" },
  { value: "3", label: "apps live on the web" },
];

export function Hero() {
  return (
    <section id="top" className="container-x relative isolate pb-16 pt-16 text-center md:pb-20 md:pt-24">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-in avatar mx-auto mb-7">
        <Image src={portrait} alt="Ronald Andrei Portugal" sizes="6rem" preload className="size-full object-cover object-top" />
      </div>
      <a href="#contact" className="hero-in kicker gap-2 hover:text-fg" style={d(0.5)}>
        <span className="dot dot-pop" /> Open to full-stack &amp; frontend roles
        <Icon name="arrow-right-linear" className="size-3.5" />
      </a>

      <h1
        className="hero-in mx-auto mt-7 max-w-2xl text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.05em] text-balance sm:text-[3.75rem] md:text-[4.25rem]"
        style={d(1)}
      >
        Ronald Andrei Portugal
      </h1>

      <p className="hero-in mx-auto mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-muted text-pretty" style={d(2)}>
        <span className="mark">Full-stack developer.</span> I build internal systems at work and ship my own apps on GitHub, from
        an online bakery to an offline-first point of sale.
      </p>

      <div className="hero-in mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row" style={d(3)}>
        <CopyEmail
          email={profile.email}
          icons={{
            copy: <Icon name="copy-linear" className="size-4" />,
            done: <Icon name="check-read-linear" className="size-4" />,
          }}
        />
        <a href={profile.resumePdf} download className="btn btn-primary h-11 px-5">
          Download resume <Icon name="download-minimalistic-bold" className="size-4" />
        </a>
      </div>

      <p className="hero-in mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted" style={d(4)}>
        <span className="flex items-center gap-1.5">
          <Icon name="map-point-bold-duotone" className="size-4 text-subtle" /> Santa Rosa, Laguna, PH
        </span>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-fg">
          GitHub <Icon name="arrow-right-up-linear" className="size-3" />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-fg">
          LinkedIn <Icon name="arrow-right-up-linear" className="size-3" />
        </a>
        <button type="button" data-open-chat className="flex items-center gap-1 hover:text-fg">
          Ask my AI <Icon name="arrow-right-linear" className="size-3" />
        </button>
      </p>

      <dl className="hero-in grid-lines mt-14 grid-cols-3 text-left" style={d(5)}>
        {FACTS.map((f) => (
          <div key={f.label} className="flex flex-col-reverse justify-end p-4 sm:p-6">
            <dt className="mt-2 text-xs leading-snug text-muted sm:text-sm">{f.label}</dt>
            <dd className="text-[1.75rem] font-semibold leading-none tracking-[-0.04em] sm:text-[2.25rem]">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
