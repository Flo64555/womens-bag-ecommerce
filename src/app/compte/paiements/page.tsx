import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PaymentManager } from "@/components/account";
import { getCurrentUser } from "@/lib/auth";
import { listPaymentMethods } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Moyens de paiement enregistrés" };

export default async function PaymentsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/connexion?next=/compte/paiements");
  const methods = await listPaymentMethods(user.id);
  return (
    <div>
      <h1 className="font-display text-3xl text-ink">Moyens de paiement enregistrés</h1>
      <p className="mt-2 text-sm text-stone-600">Retrouvez vos moyens de paiement préférés lors de vos prochains achats.</p>
      <div className="mt-8">
        <PaymentManager methods={methods} />
      </div>
    </div>
  );
}
