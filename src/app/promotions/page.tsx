import type { Metadata } from "next";
import Link from "next/link";
import { FlashCountdown, ProductCard } from "@/components/shop";
import { PageHero } from "@/components/ui";
import { getCurrentUser } from "@/lib/auth";
import { getWishlistIds, listProducts } from "@/lib/data";
import { endOfTodayDouala, formatFCFA, PROMO_CODES } from "@/lib/shop-config";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Promotions & ventes flash",
  description: "Ventes flash du jour, sacs en promotion et codes promo Bella Sacs.",
};

export default async function PromotionsPage() {
  const [flash, onSale, user] = await Promise.all([listProducts({ flash: true }), listProducts({ onSale: true }), getCurrentUser()]);
  const savedIds = user ? await getWishlistIds(user.id) : [];
  const endsAt = endOfTodayDouala();

  return (
    <>
      <PageHero eyebrow="Ventes flash" title="Promotions du moment" text="Des prix réduits sur une sélection de sacs, valables jusqu’à minuit (heure de Douala)." />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-ink p-8 text-white">
          <div>
            <p className="eyebrow !text-gold">Se termine dans</p>
            <h2 className="mt-2 font-display text-3xl">Vente flash du jour</h2>
          </div>
          <FlashCountdown endsAt={endsAt} />
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {flash.map((p) => (
            <ProductCard key={p.id} product={p} saved={savedIds.includes(p.id)} />
          ))}
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 py-12 sm:px-6 md:grid-cols-2 lg:px-8">
          {Object.entries(PROMO_CODES).map(([code, promo]) => (
            <div key={code} className="card flex items-center justify-between gap-4 p-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-stone-500">Code promo</p>
                <p className="font-mono text-2xl font-semibold text-brand">{code}</p>
                <p className="mt-1 text-sm text-stone-600">{promo.label}</p>
              </div>
              <Link href="/boutique#resultats" className="btn-outline shrink-0">
                Shopper
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl text-ink">Tous les sacs en promotion</h2>
        <p className="mt-2 text-sm text-stone-500">
          {onSale.length} modèle{onSale.length > 1 ? "s" : ""} avec un prix réduit. Économie maximale : {formatFCFA(Math.max(0, ...onSale.map((p) => (p.compareAtPrice ?? 0) - p.price)))}.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {onSale.map((p) => (
            <ProductCard key={p.id} product={p} saved={savedIds.includes(p.id)} />
          ))}
        </div>
      </section>
    </>
  );
}
