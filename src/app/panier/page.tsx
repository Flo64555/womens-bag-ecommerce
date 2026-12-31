import type { Metadata } from "next";
import { CartPageView } from "@/components/cart";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Mon panier" };

export default function CartPage() {
  return (
    <>
      <PageHero eyebrow="Panier" title="Mon panier" text="Vos articles sont conservés automatiquement, même si vous quittez le site et revenez plus tard." />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <CartPageView />
      </div>
    </>
  );
}
