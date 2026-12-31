import Link from "next/link";
import { redirect } from "next/navigation";
import { StatusPill } from "@/components/ui";
import { getCurrentUser } from "@/lib/auth";
import { getWishlistIds, listAddresses, listOrdersForUser } from "@/lib/data";
import { formatDate, formatFCFA, orderStatusLabel } from "@/lib/shop-config";

export const dynamic = "force-dynamic";
export const metadata = { title: "Mon compte" };

function Stat({ label, value, href }: { label: string; value: number; href: string }) {
  return (
    <Link href={href} className="card p-5 transition hover:border-brand">
      <p className="text-xs uppercase tracking-wider text-stone-500">{label}</p>
      <p className="mt-2 font-display text-3xl text-ink">{value}</p>
    </Link>
  );
}

export default async function AccountHome() {
  const user = await getCurrentUser();
  if (!user) redirect("/connexion?next=/compte");
  const [orders, wishlist, addresses] = await Promise.all([listOrdersForUser(user.id), getWishlistIds(user.id), listAddresses(user.id)]);
  const recent = orders.slice(0, 3);

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow">Tableau de bord</p>
        <h1 className="mt-2 font-display text-3xl text-ink">Bonjour, {user.fullName.split(" ")[0]} !</h1>
        <p className="mt-2 text-sm text-stone-600">Retrouvez ici vos commandes, vos adresses et vos favoris.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Commandes" value={orders.length} href="/compte/commandes" />
        <Stat label="Favoris" value={wishlist.length} href="/compte/favoris" />
        <Stat label="Adresses" value={addresses.length} href="/compte/adresses" />
      </div>

      <section className="card p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl text-ink">Dernières commandes</h2>
          <Link href="/compte/commandes" className="text-sm font-semibold text-brand hover:underline">
            Tout voir
          </Link>
        </div>
        {recent.length === 0 ? (
          <p className="mt-4 text-sm text-stone-500">
            Vous n’avez pas encore passé de commande.{" "}
            <Link href="/boutique" className="font-semibold text-brand underline">
              Découvrir la boutique
            </Link>
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-stone-100">
            {recent.map((o) => (
              <li key={o.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div>
                  <p className="font-mono text-sm font-semibold text-ink">{o.orderNumber}</p>
                  <p className="text-xs text-stone-500">
                    {formatDate(o.createdAt)} · {formatFCFA(o.total)}
                  </p>
                </div>
                <StatusPill label={orderStatusLabel(o.createdAt, o.paymentStatus)} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
