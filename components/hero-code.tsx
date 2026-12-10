// Decorative code behind the hero: blurred and faded out at the edges so it
// reads as texture, never competing with the name and intro.

const LEFT = `import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";

export async function GET(req: Request) {
  const user = await requireRole(req, "admin");
  const items = await db.item.findMany({
    where: { officeId: user.officeId },
    orderBy: { updatedAt: "desc" },
    take: 50,
  });
  return Response.json(items);
}

export async function POST(req: Request) {
  const body = schema.parse(await req.json());
  const saved = await db.transfer.create({ data: body });
  await audit.log("transfer.created", saved.id);
  return Response.json(saved, { status: 201 });
}`;

const RIGHT = `const queue = useOfflineQueue("sales");

function checkout(cart: Cart) {
  const total = cart.items.reduce(
    (sum, it) => sum + it.price * it.qty,
    0,
  );
  queue.push({ id: uuid(), total, at: now() });
  if (navigator.onLine) sync(queue);
  return total;
}

create policy "own office only"
  on items for select
  using (office_id = auth.office_id());

docker compose up -d --build
git push origin main`;

export function HeroCode() {
  return (
    <div className="hero-code" aria-hidden="true">
      <pre>{LEFT}</pre>
      <pre>{RIGHT}</pre>
    </div>
  );
}
