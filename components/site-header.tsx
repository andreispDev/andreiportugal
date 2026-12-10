"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";

const NAV = [
  { href: "#projects", label: "Projects" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

type Icons = Record<"logo" | "sun" | "moon" | "menu" | "close", ReactNode>;

function flip(apply: () => void) {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  apply();
  // Two frames: let the new styles paint before transitions come back.
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
}

// <html data-theme> is the source of truth (set before paint by the boot script).
function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}
const getTheme = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

export function SiteHeader({ icons }: { icons: Icons }) {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "dark");
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    flip(() => (document.documentElement.dataset.theme = next));
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  const control =
    "inline-flex size-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-fg";

  return (
    <header className="sticky top-0 z-50 px-3 pt-3">
      <div
        className={`mx-auto max-w-[56rem] rounded-2xl border border-line bg-bg/85 backdrop-blur-md transition-shadow duration-300 ${
          scrolled || open ? "shadow-[var(--shadow)]" : ""
        }`}
      >
        <div className="flex h-14 items-center gap-6 px-3 md:px-4">
          <a href="#top" aria-label="Andrei Portugal, back to top" className="flex items-center gap-2.5">
            {icons.logo}
            <span className="hidden text-[0.9375rem] font-semibold tracking-[-0.02em] lg:inline">Andrei Portugal</span>
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-0.5 text-sm">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    aria-current={active === n.href ? "true" : undefined}
                    className={`rounded-lg px-2.5 py-1.5 transition-colors hover:text-fg ${
                      active === n.href ? "bg-surface-2 text-fg" : "text-muted"
                    }`}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className={control}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              title={theme === "dark" ? "Light theme" : "Dark theme"}
            >
              {theme === "dark" ? icons.sun : icons.moon}
            </button>
            <a href="/resume/Ronald-Andrei-Portugal-Resume.pdf" download className="btn btn-primary hidden h-9 sm:inline-flex">
              Resume
            </a>
            <button
              type="button"
              className={`${control} md:hidden`}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? icons.close : icons.menu}
            </button>
          </div>
        </div>

        <nav id="mobile-nav" aria-label="Mobile" hidden={!open} className="border-t border-line px-3 pb-4 md:hidden">
          <ul className="grid gap-1 pt-3">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-[0.95rem] text-muted hover:bg-surface-2 hover:text-fg"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="/resume/Ronald-Andrei-Portugal-Resume.pdf" download className="btn btn-primary mt-3 w-full">
            Download resume
          </a>
        </nav>
      </div>
    </header>
  );
}
