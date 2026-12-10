import { ChatWidget } from "@/components/chat";
import { Icon } from "@/components/icon";
import { Interactions } from "@/components/interactions";
import { Logo } from "@/components/logo";
import { About } from "@/components/sections/about";
import { GithubActivity } from "@/components/sections/github";
import { Hero } from "@/components/sections/hero";
import { Interests } from "@/components/sections/interests";
import { Repos } from "@/components/sections/repos";
import { Work } from "@/components/sections/work";
import { Stack } from "@/components/sections/stack";
import { Timeline } from "@/components/sections/timeline";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/lib/resume";

function Footer() {
  return (
    <footer id="contact" className="container-wide pb-10 pt-8">
      <div className="cta-panel px-6 py-16 text-center sm:px-12 md:py-24" data-reveal>
        <p className="font-mono text-xs text-[#5eead4]">$ echo &quot;let&apos;s work together&quot;</p>
        <h2 className="mx-auto mt-5 max-w-3xl text-[2.75rem] font-semibold leading-[0.95] tracking-[-0.055em] sm:text-[4rem] md:text-[4.75rem]">
          Have a system to build? <span className="text-gradient">Let&apos;s talk.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-md text-[1.0625rem] text-[rgb(222_242_238/0.75)]">
          Open to full-stack and frontend roles. The quickest way to reach me is email.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${profile.email}`} className="btn h-12 bg-[#e9f5f3] px-6 text-[0.9375rem] text-[#04110f] hover:bg-white">
            <Icon name="letter-bold-duotone" /> {profile.email}
          </a>
          <a
            href={profile.resumePdf}
            download
            className="btn h-12 border-[rgb(222_242_238/0.2)] bg-[rgb(222_242_238/0.06)] px-6 text-[0.9375rem] text-[#e9f5f3] hover:bg-[rgb(222_242_238/0.12)]"
          >
            <Icon name="download-minimalistic-bold" /> Resume
          </a>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 px-1 text-sm text-subtle">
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
