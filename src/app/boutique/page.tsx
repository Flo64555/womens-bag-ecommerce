import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/shop";
import { PageHero } from "@/components/ui";
import { getCurrentUser } from "@/lib/auth";
import { getWishlistIds, listCollections, listProducts } from "@/lib/data";
import { CATEGORIES } from "@/lib/shop-config";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Boutique & collections",
  description: "Parcourez la boutique Bella Sacs : sacs à main, bandoulières, pochettes de soirée et cabas en raphia ou en wax, livrés partout au Cameroun.",
};

type SearchParams = Promise<{ q?: string; category?: string; collection?: string; sort?: string; max?: string }>;

const SORTS = [
  { value: "", label: "Nouveautés" },
  { value: "price-asc", label: "Prix croissant" },
  { value: "price-desc", label: "Prix décroissant" },
  { value: "name", label: "Nom (A à Z)" },
];

const BUDGETS = [
  { value: "", label: "Tous les prix" },
  { value: "15000", label: "Jusqu’à 15 000 FCFA" },
  { value: "25000", label: "Jusqu’à 25 000 FCFA" },
  { value: "40000", label: "Jusqu’à 40 000 FCFA" },
  { value: "60000", label: "Jusqu’à 60 000 FCFA" },
];

export default async function BoutiquePage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const maxPrice = sp.max ? Number(sp.max) : undefined;
  const [collections, items, user] = await Promise.all([
    listCollections(),
    listProducts({ q: sp.q, category: sp.category, collection: sp.collection, sort: sp.sort, maxPrice }),
    getCurrentUser(),
  ]);
  const savedIds = user ? await getWishlistIds(user.id) : [];
  const saved = new Set<number>(savedIds);
  const activeCollection = collections.find((c) => c.slug === sp.collection);

  return (
    <>
      <PageHero
        eyebrow="Catalogue"
        title={activeCollection ? activeCollection.name : "La boutique"}
        text={activeCollection ? activeCollection.description : "Sacs à main, bandoulières, pochettes et cabas : filtrez, comparez et trouvez le sac qui vous ressemble."}
      />

      <section id="collections" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl text-ink">Galerie des collections</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {collections.map((c) => (
            <Link
              key={c.slug}
              href={`/boutique?collection=${c.slug}#resultats`}
              className={`group overflow-hidden rounded-2xl border bg-white transition hover:shadow-md ${sp.collection === c.slug ? "border-brand ring-2 ring-brand/30" : "border-stone-200"}`}
            >
              <img src={c.imageUrl} alt={c.name} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="p-4">
                <p className="font-display text-lg text-ink">{c.name}</p>
                <p className="text-xs text-stone-500">{c.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="resultats" className="mx-auto max-w-7xl scroll-mt-28 px-4 pb-20 sm:px-6 lg:px-8">
        <form method="GET" action="/boutique" className="card flex flex-wrap items-end gap-3 p-4">
          <input type="hidden" name="collection" defaultValue={sp.collection ?? ""} />
          <div className="min-w-48 flex-1">
            <label className="label" htmlFor="f-q">Recherche</label>
            <input id="f-q" name="q" defaultValue={sp.q ?? ""} placeholder="Nom, couleur, matière…" className="field" />
          </div>
          <div className="w-48">
            <label className="label" htmlFor="f-cat">Catégorie</label>
            <select id="f-cat" name="category" defaultValue={sp.category ?? ""} className="field">
              <option value="">Toutes</option>
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div className="w-48">
            <label className="label" htmlFor="f-max">Budget</label>
            <select id="f-max" name="max" defaultValue={sp.max ?? ""} className="field">
              {BUDGETS.map((b) => (
                <option key={b.value} value={b.value}>
                  {b.label}
                </option>
              ))}
            </select>
          </div>
          <div className="w-44">
            <label className="label" htmlFor="f-sort">Trier par</label>
            <select id="f-sort" name="sort" defaultValue={sp.sort ?? ""} className="field">
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn-primary">
            Filtrer
          </button>
          <Link href="/boutique#resultats" className="btn-outline">
            Réinitialiser
          </Link>
        </form>

        <p className="mt-6 text-sm text-stone-500">
          {items.length} modèle{items.length > 1 ? "s" : ""} trouvé{items.length > 1 ? "s" : ""}
        </p>

        {items.length === 0 ? (
          <div className="card mt-6 p-10 text-center">
            <p className="text-stone-600">Aucun sac ne correspond à votre recherche.</p>
            <Link href="/boutique" className="btn-primary mt-4">
              Voir tous les sacs
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 xl:grid-cols-4">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} saved={saved.has(p.id)} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
