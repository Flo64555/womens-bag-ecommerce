import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, CheckCircle2 } from "lucide-react";
import { Notice } from "@/components/ui";
import { getCurrentUser } from "@/lib/auth";
import { getOrderByNumber } from "@/lib/data";
import { formatFCFA, orderSteps, paymentLabel, SITE } from "@/lib/shop-config";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Merci pour votre commande" };

type Params = Promise<{ numero: string }>;

export default async function ConfirmationPage({ params }: { params: Params }) {
  const { numero } = await params;
  const order = await getOrderByNumber(numero);
  if (!order) notFound();
  const user = await getCurrentUser();
  const isOwner = Boolean(user && order.userId === user.id);
  const steps = orderSteps(order.createdAt, order.paymentStatus);
  const firstName = order.fullName.split(" ")[0];
  const isPickup = order.deliveryMethod === "retrait";

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="card p-8 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
        <h1 className="mt-4 font-display text-4xl text-ink">Merci {firstName} !</h1>
        <p className="mt-3 text-stone-600">Votre commande a bien été enregistrée. Conservez ce numéro pour suivre votre colis.</p>
        <p className="mt-5 inline-block rounded-full bg-brand-soft px-5 py-2 font-mono text-lg font-semibold text-brand-dark">{order.orderNumber}</p>
        {order.paymentMethod === "cod" && (
          <p className="mt-4 text-sm text-stone-600">
            Vous réglerez <strong>{formatFCFA(order.total)}</strong> au livreur à la réception.
          </p>
        )}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <section className="card p-6">
          <h2 className="font-display text-xl text-ink">Suivi de votre commande</h2>
          <ol className="mt-6 space-y-5">
            {steps.map((s, i) => (
              <li key={s.label} className="flex items-start gap-4">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    s.done ? "bg-emerald-600 text-white" : s.current ? "bg-brand text-white" : "bg-stone-200 text-stone-500"
                  }`}
                >
                  {s.done ? <Check className="h-4 w-4" /> : i + 1}
                </span>
                <div>
                  <p className={`font-medium ${s.done || s.current ? "text-ink" : "text-stone-400"}`}>{s.label}</p>
                  {s.current && <p className="text-xs font-medium text-brand">En cours</p>}
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-xs text-stone-500">Délai indicatif : 1 à 5 jours ouvrés selon votre ville. Le statut évolue automatiquement.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {isOwner && (
              <Link href={`/compte/commandes/${order.orderNumber}`} className="btn-primary">
                Suivre ma commande
              </Link>
            )}
            <Link href="/boutique" className="btn-outline">
              Continuer mes achats
            </Link>
          </div>
        </section>

        <aside className="card h-fit space-y-5 p-6">
          <h2 className="font-display text-xl text-ink">Récapitulatif</h2>
          <ul className="divide-y divide-stone-100">
            {order.items.map((item) => (
              <li key={item.id} className="flex justify-between gap-3 py-3 text-sm">
                <span>
                  {item.productName} × {item.quantity}
                </span>
                <span className="font-medium">{formatFCFA(item.unitPrice * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-stone-600">Sous-total</dt>
              <dd>{formatFCFA(order.subtotal)}</dd>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <dt>Réduction{order.promoCode ? ` (${order.promoCode})` : ""}</dt>
                <dd>-{formatFCFA(order.discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-stone-600">Livraison</dt>
              <dd>{order.deliveryFee === 0 ? "Offerte" : formatFCFA(order.deliveryFee)}</dd>
            </div>
            <div className="flex justify-between border-t border-stone-200 pt-2 text-base font-semibold">
              <dt>Total</dt>
              <dd>{formatFCFA(order.total)}</dd>
            </div>
          </dl>
          <div className="rounded-xl bg-stone-50 p-4 text-sm text-stone-700">
            <p className="font-medium text-ink">{isPickup ? "Retrait en boutique" : "Livraison à domicile"}</p>
            <p className="mt-1">{isPickup ? `${order.city} · ${order.addressLine}` : `${order.addressLine}, ${order.quartier}, ${order.city}`}</p>
            <p className="mt-2 text-xs text-stone-500">
              Paiement : {paymentLabel(order.paymentMethod)} · {order.paymentStatus === "paid" ? "Payé" : "À régler à la livraison"}
            </p>
          </div>
          <Notice>
            Une question ?{" "}
            <a href={SITE.whatsapp} className="font-semibold text-brand underline">
              Écrivez-nous sur WhatsApp
            </a>
            .
          </Notice>
        </aside>
      </div>
    </div>
  );
}
