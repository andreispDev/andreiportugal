import Image from "next/image";
import { BrandIcon, Icon } from "@/components/icon";
import { SectionHead } from "@/components/section-head";
import { profile, repos, type Repo } from "@/lib/resume";
import casacrumb from "@/assets/projects/casacrumb.webp";

const byId = (id: string) => repos.find((r) => r.id === id)!;

function Links({ repo }: { repo: Repo }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {repo.live && (
        <a href={repo.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary h-9">
          Visit site <Icon name="arrow-right-up-linear" className="size-3.5" />
        </a>
      )}
      <a
        href={`https://github.com/${repo.repo}`}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-ghost h-9"
        aria-label={`${repo.name} source code on GitHub`}
      >
        <BrandIcon name="github" className="size-4 text-fg!" /> Code
      </a>
    </div>
  );
}

function Meta({ repo }: { repo: Repo }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-subtle">
      <span className="flex items-center gap-1.5">
        <span className="lang-dot" data-lang={repo.language} /> {repo.language}
      </span>
      <span>{repo.kind}</span>
      {repo.status && <span className="rounded-full bg-accent-soft px-2 py-0.5 text-brand-text">{repo.status}</span>}
    </p>
  );
}

function Tech({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {items.map((t) => (
        <li key={t} className="chip">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((p) => (
        <li key={p} className="flex gap-2.5 text-[0.9375rem] leading-snug text-muted">
          <Icon name="check-read-linear" className="mt-0.5 size-4 flex-none text-brand-text" />
          {p}
        </li>
      ))}
    </ul>
  );
}

// Phone-shaped mock of Kahel's buy list, drawn in HTML.
function PhoneMock() {
  const items = [
    { name: "Rice, 5 kg", price: "₱320", done: true },
    { name: "Eggs, 1 tray", price: "₱260", done: true },
    { name: "Cooking oil", price: "₱145", done: false },
    { name: "Coffee", price: "₱189", done: false },
  ];
  return (
    <div className="mx-auto w-[13.5rem] rounded-[2rem] border-[5px] border-[#0d1d1b] bg-[#0d1d1b] shadow-[0_30px_60px_-25px_rgb(4_17_15/0.7)]">
      <div className="overflow-hidden rounded-[1.6rem] bg-[#f6fbfa] p-3.5 text-[#0d1d1b]">
        <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-[#0d1d1b]/15" />
        <p className="text-[0.625rem] text-[#46605b]">Grocery run · budget ₱2,500</p>
        <p className="mt-0.5 text-xl font-semibold tracking-[-0.04em]">₱1,586 left</p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#d5e0dd]">
          <div className="h-full w-[37%] rounded-full bg-[#0f766e]" />
        </div>
        <ul className="mt-3 space-y-1.5">
          {items.map((it) => (
            <li key={it.name} className="flex items-center gap-2 rounded-lg bg-white px-2 py-1.5 text-[0.6875rem] shadow-sm">
              <span
                className={`grid size-3.5 place-items-center rounded border ${
                  it.done ? "border-[#0f766e] bg-[#0f766e] text-white" : "border-[#b7c8c4]"
                }`}
              >
                {it.done && <span className="block size-1.5 rounded-sm bg-white" />}
              </span>
              <span className={it.done ? "text-[#87a09b] line-through" : ""}>{it.name}</span>
              <span className="ml-auto font-mono text-[0.625rem] text-[#46605b]">{it.price}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 rounded-lg bg-[#ccebe6] px-2 py-1.5 text-center text-[0.625rem] font-medium text-[#0f766e]">
          Saved on this phone · works offline
        </p>
      </div>
    </div>
  );
}

// Monorepo and sync status mock for the store system.
function RepoMock() {
  const tree = [
    ["apps/web", "Admin web · React"],
    ["apps/mobile", "POS · Expo"],
    ["packages/core", "Shared business maths"],
    ["supabase/", "Migrations, access rules"],
  ];
  return (
    <div className="window w-full max-w-[24rem]">
      <div className="window-bar">
        <i />
        <i />
        <i />
        <span className="ml-1 font-mono">store-management-system</span>
      </div>
      <ul className="divide-y divide-line font-mono text-xs">
        {tree.map(([path, note]) => (
          <li key={path} className="flex items-center justify-between gap-3 px-3.5 py-2.5">
            <span className="text-fg">{path}</span>
            <span className="truncate text-subtle">{note}</span>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-3.5 py-2.5 text-xs">
        <span className="flex items-center gap-2 text-muted">
          <span className="size-2 rounded-full bg-amber-500" /> Offline · 12 sales queued
        </span>
        <span className="font-medium text-brand-text">Syncs on reconnect</span>
      </div>
    </div>
  );
}

export function Repos() {
  const crumb = byId("casacrumb");
  const kahel = byId("kahel");
  const store = byId("store");
  const rest = ["mintflow", "brainbox", "monorepo"].map(byId);

  return (
    <section id="projects" aria-labelledby="projects-title" className="container-wide py-20 md:py-28">
      <SectionHead
        id="projects-title"
        title="Things I've built on my own."
        sub="Open source on GitHub: a live online shop, an offline mobile app, and the tools I reach for."
      >
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
          <BrandIcon name="github" className="size-4 text-fg!" /> All repositories
        </a>
      </SectionHead>

      <div className="mt-12 grid gap-4 lg:grid-cols-6">
        {/* Casa Crumb */}
        <article className="pcard lg:col-span-4" aria-labelledby="r-casacrumb" data-reveal>
          <div className="pmedia px-5 pt-6 sm:px-8 sm:pt-8">
            <div className="window rounded-b-none border-b-0">
              <div className="window-bar">
                <i />
                <i />
                <i />
                <span className="ml-2 truncate rounded-md bg-surface-2 px-2 py-0.5 font-mono">casacrumb.vercel.app</span>
              </div>
              <Image
                src={casacrumb}
                alt="Casa Crumb storefront home page"
                sizes="(min-width: 1024px) 40rem, 90vw"
                placeholder="blur"
                className="block h-auto w-full"
              />
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
            <Meta repo={crumb} />
            <div>
              <h3 id="r-casacrumb" className="text-[1.75rem] font-semibold leading-tight tracking-[-0.04em]">
                {crumb.name}
              </h3>
              <p className="mt-2 leading-relaxed text-muted">{crumb.blurb}</p>
            </div>
            <Points items={crumb.points} />
            <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-2">
              <Tech items={crumb.tech} />
              <Links repo={crumb} />
            </div>
          </div>
        </article>

        {/* Kahel */}
        <article className="pcard lg:col-span-2" aria-labelledby="r-kahel" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
          <div className="pmedia pmedia-light grid place-items-center px-6 pb-0 pt-8">
            <div className="translate-y-6">
              <PhoneMock />
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-4 p-6">
            <Meta repo={kahel} />
            <div>
              <h3 id="r-kahel" className="text-[1.5rem] font-semibold tracking-[-0.04em]">
                {kahel.name}
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{kahel.blurb}</p>
            </div>
            <Tech items={kahel.tech} />
            <div className="mt-auto pt-2">
              <Links repo={kahel} />
            </div>
          </div>
        </article>

        {/* Store Management System */}
        <article className="pcard lg:col-span-6 lg:flex-row" aria-labelledby="r-store" data-reveal>
          <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8 lg:order-first">
            <Meta repo={store} />
            <div>
              <h3 id="r-store" className="text-[1.75rem] font-semibold leading-tight tracking-[-0.04em]">
                {store.name}
              </h3>
              <p className="mt-2 leading-relaxed text-muted">{store.blurb}</p>
            </div>
            <Points items={store.points} />
            <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-2">
              <Tech items={store.tech} />
              <Links repo={store} />
            </div>
          </div>
          <div className="pmedia grid place-items-center p-6 sm:p-10 lg:m-1.5 lg:w-[46%]">
            <RepoMock />
          </div>
        </article>

        {/* Smaller repos */}
        {rest.map((r, i) => (
          <article
            key={r.id}
            className="pcard p-6 lg:col-span-2"
            aria-labelledby={`r-${r.id}`}
            data-reveal
            style={{ "--d": i } as React.CSSProperties}
          >
            <Meta repo={r} />
            <h3 id={`r-${r.id}`} className="mt-4 text-xl font-semibold tracking-[-0.035em]">
              {r.name}
            </h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{r.blurb}</p>
            <div className="mt-4">
              <Tech items={r.tech} />
            </div>
            <div className="mt-auto pt-6">
              <Links repo={r} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
