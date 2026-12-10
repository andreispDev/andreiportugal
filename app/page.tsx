import { ChatWidget } from "@/components/chat";
import { Icon } from "@/components/icon";
import { Interactions } from "@/components/interactions";
import { Logo } from "@/components/logo";
import { About } from "@/components/sections/about";
import { GithubActivity } from "@/components/sections/github";
import { Hero } from "@/components/sections/hero";
import { Interests } from "@/components/sections/interests";
import { Projects } from "@/components/sections/projects";
import { Stack } from "@/components/sections/stack";
import { Timeline } from "@/components/sections/timeline";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/lib/resume";

function Footer() {
  return (
    <footer id="contact">
      <div className="cta-sun pb-24 pt-28 md:pb-32 md:pt-36">
        <div className="container-wide text-center" data-reveal>
          <h2 className="text-[3rem] font-semibold leading-[0.95] tracking-[-0.055em] text-[#1a0e08] sm:text-[4.5rem] md:text-[5.5rem]">
            Have a system to build?
            <span className="mt-1 block text-[#fff6ef]">Let&apos;s talk.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-[1.0625rem] text-[#2a1309]">
            Open to full-stack and frontend roles. The quickest way to reach me is email.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="btn h-12 bg-[#1a0e08] px-6 text-[0.9375rem] text-[#fff6ef] hover:bg-[#2c1e15]">
              <Icon name="letter-bold-duotone" /> {profile.email}
            </a>
            <a href={profile.resumePdf} download className="btn h-12 bg-[#fff6ef] px-6 text-[0.9375rem] text-[#1a0e08] hover:bg-white">
              <Icon name="download-minimalistic-bold" /> Resume
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-wide flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-subtle">
          <span className="flex items-center gap-2">
            <Logo size="size-6" /> © {profile.name}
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
          compact: <Icon name="minimize-square-3-bold-duotone" />,
          comfortable: <Icon name="maximize-square-3-bold-duotone" />,
          menu: <Icon name="hamburger-menu-linear" />,
          close: <Icon name="close-square-linear" />,
          palette: <Icon name="palette-round-bold-duotone" />,
        }}
      />
      <main id="main">
        <Hero />
        <About />
        <Stack />
        <Timeline />
        <Projects />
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
