import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { StatusPill } from "@/components/ui";
import { getCurrentUser } from "@/lib/auth";
import { listOrdersForUser } from "@/lib/data";
import { formatDate, formatFCFA, orderStatusLabel } from "@/lib/shop-config";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Mes commandes" };

export default async function OrdersPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/connexion?next=/compte/commandes");
  const orders = await listOrdersForUser(user.id);

  return (
    <div>
      <h1 className="font-display text-3xl text-ink">Historique & suivi des commandes</h1>
      <p className="mt-2 text-sm text-stone-600">Cliquez sur une commande pour voir son statut détaillé.</p>
      {orders.length === 0 ? (
        <div className="card mt-8 p-10 text-center">
          <p className="text-stone-600">Vous n’avez pas encore de commande.</p>
          <Link href="/boutique" className="btn-primary mt-5">
            Découvrir la boutique
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {orders.map((o) => (
            <Link key={o.id} href={`/compte/commandes/${o.orderNumber}`} className="card flex flex-wrap items-center justify-between gap-4 p-5 transition hover:border-brand">
              <div>
                <p className="font-mono text-sm font-semibold text-ink">{o.orderNumber}</p>
                <p className="text-xs text-stone-500">
                  Passée le {formatDate(o.createdAt)} · {o.city}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-ink">{formatFCFA(o.total)}</p>
                <div className="mt-1 flex justify-end">
                  <StatusPill label={orderStatusLabel(o.createdAt, o.paymentStatus)} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
