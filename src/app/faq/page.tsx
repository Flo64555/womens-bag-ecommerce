import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import { FAQ_GROUPS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Foire aux questions",
  description: "Commandes, paiement Mobile Money, livraison, retours et entretien de vos sacs : les réponses aux questions fréquentes.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="Aide" title="Foire aux questions" text="Commandes, paiement, livraison, retours : les réponses aux questions les plus fréquentes." />
      <div className="mx-auto max-w-4xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        {FAQ_GROUPS.map((group) => (
          <section key={group.title}>
            <h2 className="font-display text-2xl text-ink">{group.title}</h2>
            <div className="mt-4 space-y-3">
              {group.items.map((item) => (
                <details key={item.q} className="card group p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-ink">
                    {item.q}
                    <span aria-hidden="true" className="text-2xl leading-none text-brand transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600">{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
        <div className="card p-6 text-center text-sm text-stone-700">
          Vous ne trouvez pas votre réponse ?{" "}
          <Link href="/contact" className="font-semibold text-brand underline">
            Contactez-nous
          </Link>
        </div>
      </div>
    </>
  );
}
