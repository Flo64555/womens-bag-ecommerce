import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout";
import { PageHero } from "@/components/ui";
import { getCurrentUser } from "@/lib/auth";
import { listAddresses, listPaymentMethods } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Paiement sécurisé" };

export default async function CheckoutPage() {
  const user = await getCurrentUser();
  const addresses = user ? await listAddresses(user.id) : [];
  const methods = user ? await listPaymentMethods(user.id) : [];
  return (
    <>
      <PageHero eyebrow="Commande" title="Finaliser ma commande" text="Vérifiez vos informations, choisissez votre mode de livraison et votre moyen de paiement." />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <CheckoutForm
          user={user ? { fullName: user.fullName, email: user.email, phone: user.phone, city: user.city } : null}
          addresses={addresses}
          methods={methods}
        />
      </div>
    </>
  );
}
