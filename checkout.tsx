"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { Banknote, CreditCard, Lock, ShieldCheck, Smartphone, Store, Truck, Wallet, type LucideIcon } from "lucide-react";
import { placeOrderAction } from "@/actions/shop";
import { useCart } from "@/components/cart";
import { Notice } from "@/components/ui";
import {
  BIG_CITIES,
  CITIES,
  computeDeliveryFee,
  computeDiscount,
  DeliveryMethod,
  formatFCFA,
  FREE_SHIPPING_FROM,
  PAYMENT_METHODS,
  type CheckoutInput,
  type PaymentMethodKey,
} from "@/lib/shop-config";

export type SavedAddress = {
  id: number;
  label: string;
  fullName: string;
  phone: string;
  city: string;
  quartier: string;
  addressLine: string;
  isDefault: boolean;
};

export type SavedMethod = { id: number; type: string; label: string; phone: string | null; isDefault: boolean };
export type CheckoutUser = { fullName: string; email: string; phone: string | null; city: string | null };

const PAYMENT_ICONS: Record<PaymentMethodKey, LucideIcon> = {
  mtn_momo: Smartphone,
  orange_money: Wallet,
  card: CreditCard,
  cod: Banknote,
};

export function CheckoutForm({ user, addresses, methods }: { user: CheckoutUser | null; addresses: SavedAddress[]; methods: SavedMethod[] }) {
  const router = useRouter();
  const { lines, subtotal, ready, refresh } = useCart();
  const [pending, startTransition] = useTransition();
  const defaultAddress = addresses.find((a) => a.isDefault) ?? addresses[0];
  const defaultMethod = methods.find((m) => m.isDefault) ?? methods[0];
  const [addressId, setAddressId] = useState<string>(defaultAddress ? String(defaultAddress.id) : "");
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<CheckoutInput>({
    email: user?.email ?? "",
    fullName: defaultAddress?.fullName ?? user?.fullName ?? "",
    phone: defaultAddress?.phone ?? user?.phone ?? "",
    city: defaultAddress?.city ?? user?.city ?? "Douala",
    quartier: defaultAddress?.quartier ?? "",
    addressLine: defaultAddress?.addressLine ?? "",
    deliveryMethod: "domicile",
    paymentMethod: "mtn_momo",
    paymentPhone: defaultMethod?.phone ?? user?.phone ?? "",
    promoCode: "",
    notes: "",
  });

  const set = <K extends keyof CheckoutInput>(key: K, value: CheckoutInput[K]) => setForm((f) => ({ ...f, [key]: value }));
  const isPickup = form.deliveryMethod === "retrait";
  const pickupAvailable = BIG_CITIES.includes(form.city);
  const discount = computeDiscount(form.promoCode, subtotal);
  const afterDiscount = subtotal - discount.amount;
  const delivery = computeDeliveryFee(form.city, form.deliveryMethod, afterDiscount);
  const total = afterDiscount + delivery;

  const applyAddress = (id: string) => {
    setAddressId(id);
    const a = addresses.find((x) => String(x.id) === id);
    if (a) setForm((f) => ({ ...f, fullName: a.fullName, phone: a.phone, city: a.city, quartier: a.quartier, addressLine: a.addressLine }));
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const res = await placeOrderAction(form);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      await refresh();
      router.push(`/confirmation/${res.orderNumber}`);
    });
  };

  if (!ready) return <p className="py-20 text-center text-stone-500">Chargement de votre commande…</p>;
  if (lines.length === 0) {
    return (
      <div className="card mx-auto max-w-xl p-10 text-center">
        <h2 className="font-display text-2xl text-ink">Votre panier est vide</h2>
        <p className="mt-2 text-sm text-stone-600">Ajoutez quelques sacs avant de passer commande.</p>
        <Link href="/boutique" className="btn-primary mt-6">
          Voir la boutique
        </Link>
      </div>
    );
  }

  const deliveryOptions: { key: DeliveryMethod; title: string; text: string; icon: LucideIcon }[] = [
    { key: "domicile", title: "Livraison à domicile", text: "1 à 2 jours à Douala/Yaoundé · 2 à 5 jours ailleurs", icon: Truck },
    { key: "retrait", title: "Retrait en boutique", text: "Gratuit · Akwa (Douala) ou Bastos (Yaoundé)", icon: Store },
  ];

  return (
    <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1fr_400px]">
      <div className="space-y-6">
        {!user && (
          <Notice>
            Vous avez déjà un compte ?{" "}
            <Link href="/connexion?next=/paiement" className="font-semibold underline">
              Connectez-vous
            </Link>{" "}
            pour retrouver vos adresses et votre historique. Vous pouvez aussi commander en tant qu’invité.
          </Notice>
        )}

        <section className="card p-6">
          <h2 className="font-display text-xl text-ink">1. Vos coordonnées</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="label" htmlFor="co-email">E-mail</label>
              <input id="co-email" type="email" required className="field" value={form.email} onChange={(e) => set("email", e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="co-name">Nom complet</label>
              <input id="co-name" required className="field" value={form.fullName} onChange={(e) => set("fullName", e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="co-phone">Téléphone</label>
              <input id="co-phone" required inputMode="tel" placeholder="6XX XXX XXX" className="field" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
            </div>
          </div>
        </section>

        <section className="card p-6">
          <h2 className="font-display text-xl text-ink">2. Livraison</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {deliveryOptions.map((opt) => {
              const selected = form.deliveryMethod === opt.key;
              const Icon = opt.icon;
              return (
                <label key={opt.key} className={`flex cursor-pointer gap-3 rounded-xl border p-4 transition ${selected ? "border-brand bg-brand-soft/50" : "border-stone-200 hover:border-stone-400"}`}>
                  <input type="radio" name="delivery" className="mt-1 accent-[#8b3a1e]" checked={selected} onChange={() => set("deliveryMethod", opt.key)} />
                  <span>
                    <span className="flex items-center gap-2 font-medium text-ink">
                      <Icon className="h-4 w-4 text-brand" />
                      {opt.title}
                    </span>
                    <span className="mt-1 block text-xs text-stone-500">{opt.text}</span>
                  </span>
                </label>
              );
            })}
          </div>

          {addresses.length > 0 && !isPickup && (
            <div className="mt-5">
              <label className="label" htmlFor="saved-address">Adresse enregistrée</label>
              <select id="saved-address" className="field" value={addressId} onChange={(e) => applyAddress(e.target.value)}>
                <option value="">— Saisir une autre adresse —</option>
                {addresses.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.label} · {a.quartier}, {a.city}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="co-city">Ville</label>
              <select id="co-city" className="field" value={form.city} onChange={(e) => set("city", e.target.value)}>
                {CITIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            {!isPickup && (
              <div>
                <label className="label" htmlFor="co-quartier">Quartier</label>
                <input id="co-quartier" required className="field" value={form.quartier} onChange={(e) => set("quartier", e.target.value)} />
              </div>
            )}
            {!isPickup && (
              <div className="sm:col-span-2">
                <label className="label" htmlFor="co-address">Adresse précise et repères</label>
                <input id="co-address" required placeholder="Rue, immeuble, repère (ex. près de la pharmacie)" className="field" value={form.addressLine} onChange={(e) => set("addressLine", e.target.value)} />
              </div>
            )}
          </div>
          {isPickup && !pickupAvailable && (
            <div className="mt-4">
              <Notice tone="error">Le retrait en boutique est disponible à Douala (Akwa) et à Yaoundé (Bastos) uniquement.</Notice>
            </div>
          )}
        </section>

        <section className="card p-6">
          <h2 className="font-display text-xl text-ink">3. Paiement sécurisé</h2>
          <div className="mt-4 grid gap-3">
            {(Object.keys(PAYMENT_METHODS) as PaymentMethodKey[]).map((key) => {
              const selected = form.paymentMethod === key;
              const Icon = PAYMENT_ICONS[key];
              return (
                <label key={key} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${selected ? "border-brand bg-brand-soft/50" : "border-stone-200 hover:border-stone-400"}`}>
                  <input type="radio" name="payment" className="accent-[#8b3a1e]" checked={selected} onChange={() => set("paymentMethod", key)} />
                  <Icon className="h-5 w-5 text-brand" />
                  <span className="text-sm font-medium text-ink">{PAYMENT_METHODS[key].label}</span>
                </label>
              );
            })}
          </div>
          {PAYMENT_METHODS[form.paymentMethod].needsPhone && (
            <div className="mt-5">
              <label className="label" htmlFor="co-paymentPhone">Numéro {form.paymentMethod === "mtn_momo" ? "MTN MoMo" : "Orange Money"}</label>
              <input id="co-paymentPhone" required inputMode="tel" placeholder="6XX XXX XXX" className="field" value={form.paymentPhone} onChange={(e) => set("paymentPhone", e.target.value)} />
              <p className="mt-2 text-xs text-stone-500">Ce numéro recevra la demande de confirmation du paiement.</p>
            </div>
          )}
          <p className="mt-5 flex items-center gap-2 text-xs text-stone-500">
            <Lock className="h-3.5 w-3.5" /> Échanges chiffrés (HTTPS). Mode démonstration : aucun débit réel n’est effectué.
          </p>
        </section>

        <section className="card p-6">
          <h2 className="font-display text-xl text-ink">4. Message (facultatif)</h2>
          <textarea
            aria-label="Message pour la commande"
            rows={3}
            placeholder="Précisions pour le livreur, cadeau, etc."
            className="field mt-4"
            value={form.notes}
            onChange={(e) => set("notes", e.target.value)}
          />
        </section>
      </div>

      <aside className="h-fit space-y-4 lg:sticky lg:top-32">
        <div className="card p-6">
          <h2 className="font-display text-xl text-ink">Récapitulatif</h2>
          <ul className="mt-4 divide-y divide-stone-100">
            {lines.map((l) => (
              <li key={l.id} className="flex items-center gap-3 py-3">
                <img src={l.imageUrl} alt="" className="h-14 w-12 rounded-lg object-cover" />
                <div className="flex-1 text-sm">
                  <p className="font-medium text-ink">{l.name}</p>
                  <p className="text-xs text-stone-500">Quantité : {l.quantity}</p>
                </div>
                <span className="text-sm font-semibold">{formatFCFA(l.price * l.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-stone-600">Sous-total</dt>
              <dd>{formatFCFA(subtotal)}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-stone-600">Code promo</dt>
              <dd>
                <input
                  value={form.promoCode}
                  onChange={(e) => set("promoCode", e.target.value.toUpperCase())}
                  placeholder="BELLA10"
                  aria-label="Code promo"
                  className="w-32 rounded-lg border border-stone-300 px-2 py-1 text-right text-xs uppercase outline-none focus:border-brand"
                />
              </dd>
            </div>
            {discount.amount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <dt>Réduction</dt>
                <dd>-{formatFCFA(discount.amount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-stone-600">Livraison</dt>
              <dd>{delivery === 0 ? "Offerte" : formatFCFA(delivery)}</dd>
            </div>
            <div className="flex justify-between border-t border-stone-200 pt-3 text-base font-semibold">
              <dt>Total</dt>
              <dd>{formatFCFA(total)}</dd>
            </div>
          </dl>
          {form.promoCode && discount.error && <p className="mt-2 text-xs text-red-600">{discount.error}</p>}
          {!isPickup && subtotal < FREE_SHIPPING_FROM && (
            <p className="mt-3 text-xs text-stone-500">Plus que {formatFCFA(FREE_SHIPPING_FROM - subtotal)} pour la livraison offerte.</p>
          )}
          {error && (
            <div className="mt-4">
              <Notice tone="error">{error}</Notice>
            </div>
          )}
          <button type="submit" disabled={pending || (isPickup && !pickupAvailable)} className="btn-primary mt-5 w-full py-3.5">
            {pending ? "Traitement en cours…" : `Confirmer et payer ${formatFCFA(total)}`}
          </button>
          <p className="mt-3 flex items-center justify-center gap-2 text-xs text-stone-500">
            <ShieldCheck className="h-4 w-4 text-emerald-600" /> Commande sécurisée · Retours sous 7 jours
          </p>
        </div>
      </aside>
    </form>
  );
}
