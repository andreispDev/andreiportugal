import Image from "next/image";
import { CommitLine } from "@/components/commit-line";
import { CopyEmail } from "@/components/copy-email";
import { Icon } from "@/components/icon";
import { profile, repos } from "@/lib/resume";
import portrait from "@/assets/portrait.webp";

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

export function Hero() {
  const latest = repos[0];

  return (
    <section id="top" className="hero-dark relative">
      <div className="hero-sky">
        <div className="container-wide pb-6 pt-8 md:pt-12">
          <div className="grid gap-3 lg:grid-cols-12">
            {/* Intro */}
            <div className="hero-in tile flex flex-col p-7 sm:p-10 lg:col-span-8 lg:row-span-2" style={d(0)}>
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-line-strong bg-surface px-3 py-1 text-sm">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-[#2dd4bf] opacity-60" />
                  <span className="relative size-2 rounded-full bg-[#2dd4bf]" />
                </span>
                Open to full-stack &amp; frontend roles
              </span>

              <h1 className="mt-8 text-[3.5rem] font-semibold leading-[0.88] tracking-[-0.055em] sm:text-[5rem] lg:text-[5.75rem]">
                Andrei
                <br />
                <span className="text-gradient">Portugal</span>
              </h1>

              <p className="mt-6 max-w-xl text-[1.125rem] leading-relaxed text-muted text-pretty">
                Full-stack developer building systems for the Philippine Navy by day, and shipping my own apps on
                GitHub: an online bakery, an offline budget app and an offline-first POS.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-auto lg:pt-10">
                <CopyEmail
                  email={profile.email}
                  icons={{
                    copy: <Icon name="copy-linear" className="size-4" />,
                    done: <Icon name="check-read-linear" className="size-4" />,
                  }}
                />
                <a href="#projects" className="btn btn-primary h-12 px-6 text-[0.9375rem]">
                  See my projects <Icon name="arrow-right-linear" className="size-4" />
                </a>
              </div>
            </div>

            {/* Portrait */}
            <div
              className="hero-in tile flex min-h-[22rem] items-end justify-center bg-[radial-gradient(70%_60%_at_50%_100%,rgb(45_212_191/0.35),transparent_70%)] lg:col-span-4 lg:row-span-2"
              style={d(1)}
            >
              <div className="portrait-dots" aria-hidden="true" />
              <div className="portrait w-64 pt-8 sm:w-72">
                <Image src={portrait} alt="Portrait of Andrei Portugal" sizes="18rem" preload className="block h-auto w-full" />
              </div>
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl border border-line bg-[#031110]/70 px-4 py-3 text-sm backdrop-blur-md">
                <span className="font-medium">{profile.role}</span>
                <span className="flex items-center gap-1 text-subtle">
                  <Icon name="map-point-bold-duotone" className="size-3.5" /> Laguna, PH
                </span>
              </div>
            </div>

            {/* Experience */}
            <div className="hero-in tile flex flex-col justify-between gap-6 p-6 lg:col-span-3" style={d(2)}>
              <Icon name="case-minimalistic-bold-duotone" className="size-6 text-brand-text" />
              <div>
                <p className="text-[2.75rem] font-semibold leading-none tracking-[-0.05em]">
                  {profile.yearsExperience}
                  <span className="text-brand-text">+</span>
                </p>
                <p className="mt-2 text-sm text-muted">years building government systems</p>
              </div>
            </div>

            {/* GitHub activity */}
            <div className="hero-in tile flex flex-col justify-between gap-4 p-6 lg:col-span-5" style={d(3)}>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 font-medium">
                  <Icon name="git-branch-bold-duotone" className="size-4 text-brand-text" /> Shipping weekly
                </span>
                <a href="#activity" className="text-subtle hover:text-fg">
                  Activity ↓
                </a>
              </div>
              <CommitLine />
            </div>

            {/* Latest project */}
            <a
              href={latest.live ?? `https://github.com/${latest.repo}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-in tile group flex flex-col justify-between gap-6 p-6 transition-colors hover:border-[rgb(94_234_212/0.4)] lg:col-span-4"
              style={d(4)}
            >
              <span className="flex items-center justify-between text-sm text-subtle">
                Latest launch
                <Icon
                  name="arrow-right-up-linear"
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
              <span>
                <span className="block text-xl font-semibold tracking-[-0.03em]">{latest.name}</span>
                <span className="mt-1 block text-sm text-muted">Online cookie shop, live in Batangas</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
