import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthForms } from "@/components/account";
import { Notice, PageHero } from "@/components/ui";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Connexion & inscription" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; compte?: string }> }) {
  const sp = await searchParams;
  const next = sp.next && sp.next.startsWith("/") && !sp.next.startsWith("//") ? sp.next : "/compte";
  const user = await getCurrentUser();
  if (user) redirect(next);

  return (
    <>
      <PageHero eyebrow="Mon compte" title="Connexion & inscription" text="Retrouvez votre panier, vos commandes, vos adresses et vos favoris, où que vous soyez." />
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
        <aside className="space-y-5">
          <h2 className="font-display text-2xl text-ink">Pourquoi créer un compte ?</h2>
          <ul className="list-disc space-y-3 pl-5 text-sm text-stone-700">
            <li>
              <strong>Historique et suivi</strong> de toutes vos commandes.
            </li>
            <li>
              <strong>Carnet d’adresses</strong> : livrez en un clic à domicile ou au bureau.
            </li>
            <li>
              <strong>Moyens de paiement</strong> enregistrés (MTN MoMo, Orange Money).
            </li>
            <li>
              <strong>Liste d’envies</strong> et panier conservés d’une visite à l’autre.
            </li>
          </ul>
          {sp.compte === "supprime" && <Notice tone="success">Votre compte a bien été supprimé.</Notice>}
        </aside>
        <AuthForms next={next} />
      </div>
    </>
  );
}
