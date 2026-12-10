import Image from "next/image";
import { CommitLine } from "@/components/commit-line";
import { CopyEmail } from "@/components/copy-email";
import { Icon } from "@/components/icon";
import { Logo } from "@/components/logo";
import { profile } from "@/lib/resume";
import portrait from "@/assets/portrait.webp";

const FACTS = [
  { label: "Role", value: profile.role },
  { label: "Experience", value: `${profile.yearsExperience} years, government sector` },
  { label: "Based in", value: "Santa Rosa, Laguna, PH" },
  { label: "Works with", value: "React · Next.js · Node.js · PostgreSQL" },
];

export function Hero() {
  return (
    <section id="top" className="hero-sunset relative">
      <div className="hero-sky">
        <div className="container-wide flex flex-col items-center pb-4 pt-12 text-center md:pt-20">
          <a href="#contact" className="hero-in badge-pill">
            <Logo size="size-6" />
            <span className="font-medium">Open to roles</span>
            <span className="hidden text-muted sm:inline">full-stack &amp; frontend</span>
            <Icon name="arrow-right-linear" className="size-3.5 text-muted" />
          </a>

          <h1
            className="hero-in mt-7 text-[3.75rem] font-semibold leading-[0.88] tracking-[-0.055em] sm:text-[5rem] md:text-[6.25rem]"
            style={{ "--d": 1 } as React.CSSProperties}
          >
            Andrei <br className="sm:hidden" />
            <span className="text-gradient">Portugal</span>
          </h1>

          <p
            className="hero-in mx-auto mt-6 max-w-xl text-[1.125rem] leading-relaxed text-muted text-pretty"
            style={{ "--d": 2 } as React.CSSProperties}
          >
            I build modern web solutions and turn my own ideas into useful applications. Still honing my craft on the
            way to becoming a <span className="text-fg">full-stack software engineer</span>, and adapting AI into the
            way I work.
          </p>

          <div
            className="hero-in mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
            style={{ "--d": 3 } as React.CSSProperties}
          >
            <CopyEmail
              email={profile.email}
              icons={{
                copy: <Icon name="copy-linear" className="size-4" />,
                done: <Icon name="check-read-linear" className="size-4" />,
              }}
            />
            <a href={profile.resumePdf} download className="btn btn-primary h-12 px-6 text-[0.9375rem]">
              Download resume <Icon name="arrow-right-linear" className="size-4" />
            </a>
          </div>

          <ul
            className="hero-in mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted"
            style={{ "--d": 4 } as React.CSSProperties}
          >
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-fg">
                GitHub <Icon name="arrow-right-up-linear" className="size-3" />
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-fg">
                LinkedIn <Icon name="arrow-right-up-linear" className="size-3" />
              </a>
            </li>
            <li>
              <button type="button" data-open-chat className="flex items-center gap-1.5 hover:text-fg">
                <Icon name="chat-round-dots-bold-duotone" className="size-3.5" /> Ask my AI
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Showcase: a framed "profile window" that sits on the horizon. */}
      <div className="container-wide relative mt-14 pb-8 md:mt-16">
        <div className="hero-in device" style={{ "--d": 4 } as React.CSSProperties}>
          <div className="device-screen">
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-[#ff5b14]" />
              </span>
              <span className="font-mono text-xs text-white/55">~/andrei-portugal</span>
              <button
                type="button"
                data-open-chat
                className="ml-auto rounded-lg bg-[#ff5b14] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#ff6f30]"
              >
                Ask my AI
              </button>
            </div>

            <div className="grid md:grid-cols-[0.95fr_1.05fr]">
              <div className="panel panel-ember min-h-0 place-items-end rounded-none px-10 pt-10">
                <div className="portrait w-56 sm:w-64">
                  <Image
                    src={portrait}
                    alt="Portrait of Andrei Portugal"
                    sizes="16rem"
                    preload
                    className="block h-auto w-full"
                  />
                </div>
              </div>

              <div className="flex flex-col p-6 text-left md:p-8">
                <p className="font-mono text-xs text-[#ff8a4c]">$ whoami</p>
                <dl className="mt-4 divide-y divide-white/10">
                  {FACTS.map((f) => (
                    <div key={f.label} className="grid grid-cols-[6.5rem_1fr] gap-3 py-2.5 text-sm">
                      <dt className="text-white/50">{f.label}</dt>
                      <dd className="text-white/90">{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-auto pt-6">
                  <CommitLine />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
