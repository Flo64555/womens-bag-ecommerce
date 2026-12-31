import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AddressManager } from "@/components/account";
import { getCurrentUser } from "@/lib/auth";
import { listAddresses } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Carnet d’adresses" };

export default async function AddressesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/connexion?next=/compte/adresses");
  const addresses = await listAddresses(user.id);
  return (
    <div>
      <h1 className="font-display text-3xl text-ink">Carnet d’adresses</h1>
      <p className="mt-2 text-sm text-stone-600">Vos adresses de livraison, réutilisables à chaque commande.</p>
      <div className="mt-8">
        <AddressManager addresses={addresses} />
      </div>
    </div>
  );
}
