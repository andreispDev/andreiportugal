import { ChatWidget } from "@/components/chat";
import { Icon } from "@/components/icon";
import { Interactions } from "@/components/interactions";
import { Logo } from "@/components/logo";
import { About } from "@/components/sections/about";
import { GithubActivity } from "@/components/sections/github";
import { Hero } from "@/components/sections/hero";
import { Stats } from "@/components/sections/stats";
import { Interests } from "@/components/sections/interests";
import { Repos } from "@/components/sections/repos";
import { Work } from "@/components/sections/work";
import { Stack } from "@/components/sections/stack";
import { Timeline } from "@/components/sections/timeline";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/lib/resume";

function Footer() {
  return (
    <footer>
      <section id="contact" aria-labelledby="contact-title" className="container-x py-20 text-center md:py-24">
        <div className="card contact-card px-6 py-14 md:py-16" data-reveal>
          <span className="kicker">Contact</span>
          <h2
            id="contact-title"
            className="mx-auto mt-5 max-w-md text-[2rem] font-semibold leading-[1.05] tracking-[-0.04em] text-balance md:text-[2.75rem]"
          >
            Have a system to build? <span className="mark">Let&apos;s talk.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-sm leading-relaxed text-muted">
            Open to full-stack and frontend roles. The quickest way to reach me is email.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="btn btn-primary h-11 px-5">
              <Icon name="letter-bold-duotone" /> Email me
            </a>
            <a href={profile.resumePdf} download className="btn btn-ghost h-11 px-5">
              <Icon name="download-minimalistic-bold" /> Resume
            </a>
          </div>
        </div>
      </section>

      <div className="border-t border-line">
        <div className="container-x flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-subtle">
          <span className="flex items-center gap-2">
            <Logo size="size-6" /> © Ronald Andrei Portugal
          </span>
          <span className="flex gap-5">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
              LinkedIn
            </a>
            <a href="#top" className="hover:text-fg">
              Back to top
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader
        icons={{
          logo: <Logo />,
          sun: <Icon name="sun-2-bold-duotone" />,
          moon: <Icon name="moon-bold-duotone" />,
          menu: <Icon name="hamburger-menu-linear" />,
          close: <Icon name="close-square-linear" />,
        }}
      />
      <main id="main">
        <Hero />
        <Stats />
        <Repos />
        <Work />
        <About />
        <Timeline />
        <Stack />
        <GithubActivity />
        <Interests />
      </main>
      <Footer />
      <ChatWidget
        icons={{
          send: <Icon name="plain-bold" className="size-4" />,
          stop: <Icon name="stop-circle-bold" className="size-4" />,
          spark: <Icon name="stars-minimalistic-bold-duotone" className="size-4" />,
          user: <Icon name="user-rounded-bold-duotone" className="size-3.5" />,
          reset: <Icon name="refresh-linear" className="size-3.5" />,
          close: <Icon name="close-square-linear" className="size-4" />,
          chat: <Icon name="chat-round-dots-bold-duotone" className="size-6" />,
        }}
      />
      <Interactions />
    </>
  );
}
