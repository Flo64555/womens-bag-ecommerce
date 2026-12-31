import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ProductCard } from "@/components/shop";
import { getCurrentUser } from "@/lib/auth";
import { listWishlistProducts } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Liste d’envies" };

export default async function FavoritesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/connexion?next=/compte/favoris");
  const items = await listWishlistProducts(user.id);
  return (
    <div>
      <h1 className="font-display text-3xl text-ink">Ma liste d’envies</h1>
      <p className="mt-2 text-sm text-stone-600">Les sacs que vous aimez, conservés pour plus tard.</p>
      {items.length === 0 ? (
        <div className="card mt-8 p-10 text-center">
          <p className="text-stone-600">Votre liste d’envies est vide. Cliquez sur le cœur d’un sac pour le sauvegarder.</p>
          <Link href="/boutique" className="btn-primary mt-5">
            Parcourir la boutique
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 xl:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} saved />
          ))}
        </div>
      )}
    </div>
  );
}
