import Image from "next/image";
import { CopyEmail } from "@/components/copy-email";
import { Icon } from "@/components/icon";
import { Words } from "@/components/words";
import portrait from "@/assets/portrait.webp";
import { profile } from "@/lib/resume";

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;


export function Hero() {
  return (
    <section id="top" className="container-x relative isolate pb-14 pt-16 text-center md:pb-16 md:pt-24">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-in avatar mx-auto mb-7">
        <Image src={portrait} alt="Ronald Andrei Portugal" sizes="6rem" preload className="size-full object-cover object-top" />
      </div>
      <a href="#contact" className="hero-in kicker gap-2 hover:text-fg" style={d(0.5)}>
        <span className="dot dot-pop" /> Open to full-stack &amp; frontend roles
        <Icon name="arrow-right-linear" className="size-3.5" />
      </a>

      <h1 className="hero-words mx-auto mt-7 max-w-2xl text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.05em] text-balance sm:text-[3.75rem] md:text-[4.25rem]">
        <Words text="Ronald Andrei Portugal" start={2} />
      </h1>

      <p className="hero-in mx-auto mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-muted text-pretty" style={d(6)}>
        <span className="mark">Full-stack developer.</span> I build web and mobile apps end to end, from clean,
        responsive interfaces to the APIs and databases behind them.
      </p>

      <div className="hero-in mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row" style={d(7)}>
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

      <p className="hero-in mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted" style={d(8)}>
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
    </section>
  );
}
