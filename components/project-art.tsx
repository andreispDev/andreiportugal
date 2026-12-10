// Small drawn previews of each project, built from plain shapes and theme colours
// (no screenshots), so they stay crisp and follow light and dark mode.

function Window({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`art-window ${className}`}>
      <div className="flex items-center gap-1 border-b border-line px-2.5 py-1.5">
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="ml-2 font-mono text-[0.5625rem] text-subtle">{title}</span>
      </div>
      {children}
    </div>
  );
}

const Bar = ({ w, className = "bg-line-strong" }: { w: string; className?: string }) => (
  <span className={`block h-1.5 rounded-full ${className}`} style={{ width: w }} />
);

function Cookie() {
  return (
    <span className="relative block aspect-square w-full rounded-full bg-[#c9a27a] dark:bg-[#a8825c]">
      <span className="absolute left-[28%] top-[30%] size-[14%] rounded-full bg-[#5b3a22]" />
      <span className="absolute left-[58%] top-[24%] size-[12%] rounded-full bg-[#5b3a22]" />
      <span className="absolute left-[44%] top-[58%] size-[15%] rounded-full bg-[#5b3a22]" />
      <span className="absolute left-[20%] top-[62%] size-[10%] rounded-full bg-[#5b3a22]" />
    </span>
  );
}

function CasaCrumb() {
  return (
    <>
      <Window title="casacrumb.vercel.app" className="inset-x-8 top-6">
        <div className="grid grid-cols-3 gap-3 p-3">
          {["Classic", "Matcha", "Ube"].map((n, i) => (
            <div key={n} className="space-y-1.5">
              <div className="rounded-md bg-surface-2 p-2">
                <Cookie />
              </div>
              <p className="text-[0.5625rem] font-medium">{n}</p>
              <p className="font-mono text-[0.5rem] text-subtle">₱{85 + i * 10}</p>
            </div>
          ))}
        </div>
      </Window>
      <span className="art-pill right-5 top-3">
        <span className="dot" /> 6 cookies · ₱540
      </span>
    </>
  );
}

function Kahel() {
  return (
    <div className="art-window inset-x-0 top-5 mx-auto w-36 rounded-[1.25rem] p-3 pb-6">
      <span className="mx-auto mb-2 block h-1 w-8 rounded-full bg-line-strong" />
      <p className="text-[0.5rem] text-subtle">Grocery budget</p>
      <p className="font-mono text-sm font-semibold">₱3,120 left</p>
      <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-surface-2">
        <span className="block h-full w-[62%] rounded-full bg-accent" />
      </span>
      <ul className="mt-3 space-y-1.5">
        {[true, true, false].map((done, i) => (
          <li key={i} className="flex items-center gap-1.5">
            <span
              className={`grid size-2.5 place-items-center rounded-[3px] border ${done ? "border-accent bg-accent" : "border-line-strong"}`}
            />
            <Bar w={["70%", "55%", "64%"][i]} className={done ? "bg-line" : "bg-line-strong"} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Store() {
  return (
    <>
      <div className="art-window left-8 top-5 w-36 p-3">
        <p className="text-center font-mono text-[0.5625rem] font-semibold">BRANCH 03 · POS</p>
        <span className="my-2 block border-t border-dashed border-line-strong" />
        {[
          ["Rice 5kg", "289"],
          ["Eggs x12", "96"],
          ["Soap", "45"],
        ].map(([a, b]) => (
          <p key={a} className="flex justify-between font-mono text-[0.5rem] leading-4 text-muted">
            <span>{a}</span>
            <span>{b}</span>
          </p>
        ))}
        <span className="my-2 block border-t border-dashed border-line-strong" />
        <p className="flex justify-between font-mono text-[0.5625rem] font-semibold">
          <span>TOTAL</span>
          <span>₱430</span>
        </p>
      </div>
      <span className="art-pill right-6 top-8">
        <span className="size-1.5 rounded-full bg-amber-500" /> Offline · 12 queued
      </span>
      <span className="art-pill right-10 top-[4.75rem]">
        <span className="dot" /> Synced 2s ago
      </span>
    </>
  );
}

function MintFlow() {
  const cols = [
    { name: "To do", cards: 2 },
    { name: "Doing", cards: 2 },
    { name: "Done", cards: 1 },
  ];
  return (
    <Window title="MintFlow · Projects" className="inset-x-8 top-6">
      <div className="grid grid-cols-3 gap-2 p-2.5">
        {cols.map((c, ci) => (
          <div key={c.name} className="rounded-md bg-surface-2 p-1.5">
            <p className="mb-1.5 text-[0.5rem] font-medium text-muted">{c.name}</p>
            {Array.from({ length: c.cards }, (_, i) => (
              <div key={i} className="mb-1.5 rounded border border-line bg-surface p-1.5">
                <Bar w={i ? "60%" : "80%"} />
                <span className="mt-1.5 flex items-center justify-between">
                  <span className={`size-2.5 rounded-full ${ci === 2 ? "bg-accent" : "bg-line-strong"}`} />
                  <span className="h-1 w-3 rounded-full bg-line" />
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Window>
  );
}

function BrainBox() {
  return (
    <Window title="BrainBox Reviewer" className="inset-x-8 top-6">
      <div className="p-3">
        <div className="flex items-center gap-1.5 rounded-md border border-line px-2 py-1">
          <span className="size-2 rounded-full border border-subtle" />
          <span className="text-[0.5625rem] text-subtle">Search topics…</span>
        </div>
        <div className="mt-2 flex gap-1">
          {["Verbal", "Numerical", "Analytical"].map((t, i) => (
            <span
              key={t}
              className={`rounded px-1.5 py-0.5 text-[0.5rem] ${i === 1 ? "bg-accent-soft text-brand-text" : "bg-surface-2 text-muted"}`}
            >
              {t}
            </span>
          ))}
        </div>
        <ul className="mt-2.5 space-y-2">
          {["72%", "58%"].map((w) => (
            <li key={w} className="flex items-center gap-2">
              <span className="grid h-4 w-6 place-items-center rounded-sm bg-surface-2">
                <span className="ml-px size-0 border-y-[3px] border-l-[5px] border-y-transparent border-l-muted" />
              </span>
              <Bar w={w} />
            </li>
          ))}
        </ul>
      </div>
    </Window>
  );
}

function Monorepo() {
  const box = "art-window relative px-2.5 py-1.5 font-mono text-[0.5625rem]";
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 pt-2">
      <div className="flex gap-3">
        {["apps/web", "apps/dashboard", "apps/api"].map((a) => (
          <span key={a} className={box}>
            {a}
          </span>
        ))}
      </div>
      <div className="relative h-4 w-56">
        <span className="absolute left-[14%] right-[14%] top-0 h-2 rounded-b-md border-x border-b border-line-strong" />
        <span className="absolute left-1/2 top-0 h-full border-l border-line-strong" />
      </div>
      <span className={`${box} -mt-4 border-accent text-brand-text`}>packages/shared</span>
    </div>
  );
}

const ART: Record<string, () => React.ReactNode> = {
  casacrumb: CasaCrumb,
  kahel: Kahel,
  store: Store,
  mintflow: MintFlow,
  brainbox: BrainBox,
  monorepo: Monorepo,
};

export function ProjectArt({ id }: { id: string }) {
  const Art = ART[id];
  if (!Art) return null;
  return (
    <div className="art" aria-hidden="true">
      <Art />
    </div>
  );
}
