import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { AddToCartForm, ProductCard, RecentlyViewed, RecordView, ReviewsBlock, WishlistButton } from "@/components/shop";
import { Breadcrumbs, Stars } from "@/components/ui";
import { getCurrentUser } from "@/lib/auth";
import { getProductBySlug, getWishlistIds, listProducts, listReviews } from "@/lib/data";
import { averageRating, CATEGORY_LABEL, formatFCFA } from "@/lib/shop-config";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Produit introuvable" };
  return {
    title: product.name,
    description: product.description.slice(0, 155),
    openGraph: { title: product.name, description: product.description.slice(0, 155), images: [product.imageUrl] },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const [reviews, related, user] = await Promise.all([
    listReviews(product.id),
    listProducts({ collection: product.collectionSlug, excludeId: product.id, limit: 4 }),
    getCurrentUser(),
  ]);
  const savedIds = user ? await getWishlistIds(user.id) : [];
  const isSaved = savedIds.includes(product.id);
  const avg = averageRating(reviews);
  const compare = product.compareAtPrice ?? 0;
  const onSale = compare > product.price;
  const percent = onSale ? Math.round(100 - (product.price * 100) / compare) : 0;
  const stockLabel = product.stock <= 0 ? "Épuisé" : product.stock <= 5 ? `Plus que ${product.stock} en stock` : "En stock";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { href: "/", label: "Accueil" },
          { href: "/boutique", label: "Boutique" },
          { href: `/boutique?category=${product.category}#resultats`, label: CATEGORY_LABEL[product.category] ?? "Sacs" },
          { label: product.name },
        ]}
      />

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="relative">
          <img src={product.imageUrl} alt={product.name} className="aspect-[4/5] w-full rounded-3xl bg-stone-100 object-cover" />
          {onSale && <span className="absolute left-4 top-4 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">-{percent} %</span>}
        </div>

        <div>
          <p className="eyebrow">
            {CATEGORY_LABEL[product.category]} · {product.color}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-ink">{product.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-stone-600">
            <Stars value={avg} />
            <a href="#avis" className="hover:underline">
              {reviews.length > 0 ? `${reviews.length} avis clients` : "Soyez la première à donner votre avis"}
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-3">
            <span className="font-display text-3xl font-semibold text-ink">{formatFCFA(product.price)}</span>
            {onSale && <span className="text-lg text-stone-400 line-through">{formatFCFA(compare)}</span>}
          </div>

          <p className="mt-6 leading-relaxed text-stone-700">{product.description}</p>

          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-stone-200 bg-white p-5 text-sm">
            <div>
              <dt className="text-stone-500">Matière</dt>
              <dd className="font-medium text-ink">{product.material}</dd>
            </div>
            <div>
              <dt className="text-stone-500">Couleur</dt>
              <dd className="font-medium text-ink">{product.color}</dd>
            </div>
            <div>
              <dt className="text-stone-500">Dimensions (L × H × P)</dt>
              <dd className="font-medium text-ink">{product.dimensions}</dd>
            </div>
            <div>
              <dt className="text-stone-500">Disponibilité</dt>
              <dd className={`font-medium ${product.stock <= 0 ? "text-red-600" : "text-emerald-700"}`}>{stockLabel}</dd>
            </div>
          </dl>

          <div className="mt-6 flex items-center gap-3">
            <AddToCartForm productId={product.id} stock={product.stock} />
            <WishlistButton productId={product.id} initialSaved={isSaved} className="h-12 w-12 border border-stone-300" />
          </div>

          <ul className="mt-8 space-y-3 text-sm text-stone-700">
            <li className="flex items-center gap-3">
              <Truck className="h-4 w-4 shrink-0 text-brand" /> Livraison de 1 à 5 jours partout au Cameroun, offerte dès 50 000 FCFA
            </li>
            <li className="flex items-center gap-3">
              <RotateCcw className="h-4 w-4 shrink-0 text-brand" /> Retour possible sous 7 jours (article non utilisé)
            </li>
            <li className="flex items-center gap-3">
              <ShieldCheck className="h-4 w-4 shrink-0 text-brand" /> MTN MoMo, Orange Money, carte bancaire ou paiement à la livraison
            </li>
          </ul>
          <p className="mt-6 text-sm text-stone-500">
            Besoin d’aide pour choisir ? Consultez le{" "}
            <Link href="/guide-des-tailles" className="font-semibold text-brand underline">
              guide des tailles
            </Link>
            .
          </p>
        </div>
      </div>

      <section id="avis" className="mt-20 scroll-mt-28">
        <h2 className="mb-8 font-display text-2xl text-ink">Avis sur {product.name}</h2>
        <ReviewsBlock reviews={reviews} productId={product.id} defaultName={user?.fullName.split(" ")[0] ?? ""} />
      </section>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-8 font-display text-2xl text-ink">Vous aimerez aussi</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} saved={savedIds.includes(p.id)} />
            ))}
          </div>
        </section>
      )}

      <RecordView item={{ slug: product.slug, name: product.name, price: product.price, imageUrl: product.imageUrl }} />
      <RecentlyViewed excludeSlug={product.slug} />
    </div>
  );
}
