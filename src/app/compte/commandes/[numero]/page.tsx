import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Check } from "lucide-react";
import { StatusPill } from "@/components/ui";
import { getCurrentUser } from "@/lib/auth";
import { getOrderByNumber } from "@/lib/data";
import { formatDate, formatFCFA, orderSteps, orderStatusLabel, paymentLabel } from "@/lib/shop-config";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Suivi de commande" };

type Params = Promise<{ numero: string }>;

export default async function OrderDetail({ params }: { params: Params }) {
  const { numero } = await params;
  const user = await getCurrentUser();
  if (!user) redirect(`/connexion?next=/compte/commandes/${numero}`);
  const order = await getOrderByNumber(numero);
  if (!order || order.userId !== user.id) notFound();
  const steps = orderSteps(order.createdAt, order.paymentStatus);
  const isPickup = order.deliveryMethod === "retrait";

  return (
    <div className="space-y-6">
      <Link href="/compte/commandes" className="text-sm font-medium text-brand hover:underline">
        ← Mes commandes
      </Link>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-ink">Commande {order.orderNumber}</h1>
          <p className="mt-1 text-sm text-stone-500">Passée le {formatDate(order.createdAt)}</p>
        </div>
        <StatusPill label={orderStatusLabel(order.createdAt, order.paymentStatus)} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <section className="card p-6">
          <h2 className="font-display text-xl text-ink">Statut de la livraison</h2>
          <ol className="mt-6 space-y-5">
            {steps.map((s) => (
              <li key={s.label} className="flex items-center gap-4">
                <span className={`flex h-7 w-7 items-center justify-center rounded-full ${s.done ? "bg-emerald-600 text-white" : s.current ? "bg-brand text-white" : "bg-stone-200 text-stone-500"}`}>
                  {s.done ? <Check className="h-4 w-4" /> : <span className="h-2 w-2 rounded-full bg-current" />}
                </span>
                <span className={`font-medium ${s.done || s.current ? "text-ink" : "text-stone-400"}`}>
                  {s.label}
                  {s.current && <span className="ml-2 text-xs font-normal text-brand">(en cours)</span>}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <aside className="card h-fit space-y-4 p-6 text-sm">
          <div>
            <p className="font-semibold text-ink">{isPickup ? "Retrait en boutique" : "Livraison à domicile"}</p>
            <p className="mt-1 text-stone-600">
              {isPickup ? `${order.city} · ${order.addressLine}` : `${order.fullName} · ${order.addressLine}, ${order.quartier}, ${order.city}`}
            </p>
          </div>
          <div>
            <p className="font-semibold text-ink">Paiement</p>
            <p className="mt-1 text-stone-600">
              {paymentLabel(order.paymentMethod)} · {order.paymentStatus === "paid" ? "Payé" : "À régler à la livraison"}
            </p>
          </div>
          <dl className="space-y-2 border-t border-stone-100 pt-4">
            <div className="flex justify-between">
              <dt className="text-stone-600">Sous-total</dt>
              <dd>{formatFCFA(order.subtotal)}</dd>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <dt>Réduction</dt>
                <dd>-{formatFCFA(order.discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-stone-600">Livraison</dt>
              <dd>{order.deliveryFee === 0 ? "Offerte" : formatFCFA(order.deliveryFee)}</dd>
            </div>
            <div className="flex justify-between border-t border-stone-100 pt-2 font-semibold">
              <dt>Total</dt>
              <dd>{formatFCFA(order.total)}</dd>
            </div>
          </dl>
        </aside>
      </div>

      <section className="card p-6">
        <h2 className="font-display text-xl text-ink">Articles</h2>
        <ul className="mt-4 divide-y divide-stone-100">
          {order.items.map((item) => (
            <li key={item.id} className="flex items-center gap-4 py-4">
              <img src={item.imageUrl} alt={item.productName} className="h-20 w-16 rounded-xl object-cover" />
              <div className="flex-1">
                <Link href={`/produit/${item.productSlug}`} className="font-medium text-ink hover:text-brand">
                  {item.productName}
                </Link>
                <p className="text-xs text-stone-500">
                  {item.quantity} × {formatFCFA(item.unitPrice)}
                </p>
              </div>
              <span className="font-semibold">{formatFCFA(item.unitPrice * item.quantity)}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
