import { BrandIcon } from "@/components/icon";
import type { BrandIconName } from "@/lib/icons.generated";

// Tech names as written in lib/resume.ts, mapped to their brand logo.
const LOGO: Record<string, BrandIconName> = {
  react: "react",
  "react 19": "react",
  "react native": "react",
  "next.js": "nextdotjs",
  typescript: "typescript",
  javascript: "javascript",
  vite: "vite",
  "tailwind v4": "tailwindcss",
  "tailwind css": "tailwindcss",
  supabase: "supabase",
  expo: "expo",
  pnpm: "pnpm",
  astro: "astro",
  express: "express",
  mysql: "mysql",
  postgresql: "postgresql",
  redis: "redis",
  ollama: "ollama",
  vitest: "vitest",
  "github actions": "githubactions",
  "node.js": "nodedotjs",
  "socket.io": "socketdotio",
  docker: "docker",
  caddy: "caddy",
  nginx: "nginx",
  laravel: "laravel",
  livewire: "livewire",
  leaflet: "leaflet",
};

export function TechChip({ name }: { name: string }) {
  const logo = LOGO[name.toLowerCase()];
  return (
    <li className="chip gap-1.5">
      {logo && <BrandIcon name={logo} className="logo-color size-3.5" />}
      {name}
    </li>
  );
}
